import type { Getter, Setter, WritableAtom } from 'jotai';
import { atom, getDefaultStore } from 'jotai';
import { atomFamily } from 'jotai/utils';
import * as _ from 'lodash-es';

import { REFRESH_SILENTLY, REFRESH_WITH_SUSPENSE } from './symbols';

interface IBatchAsyncAtomFamilyProps<AtomType, Param> {
  /**
   * The async fetch request function that will be called to fetch the data.
   * @param get {Getter} Jotai getter method.
   * @param params {Param[]} The params of the items to fetch.
   * @returns {Promise<AtomType[]>} The fetched items.
   */
  asyncFetchRequest: (get: Getter, params: Param[]) => Promise<AtomType[]>;

  /**
   * The function to convert the param to a string.
   * @param param {Param} The param to convert to a string.
   * @returns {string} The string representation of the param.
   */
  paramToString: (param: Param) => string;
  /**
   * The function to get the id of the item.
   * @param item {AtomType} The item to get the id of.
   * @returns {string} The id of the item.
   */
  getId: (item: AtomType) => string;
  /**
   * The throttle timeout for the batched requests.
   */
  throttleOptions?: {
    trailing?: boolean;
    leading?: boolean;
    timeout?: number;
  };
  /**
   * The batch size for the requests.
   */
  batchSize?: number;
  /**
   * The debug prefix for the atoms created by this custom atom.
   */
  debugPrefix?: string;
}

type ResolveFn<AtomType> = (value: AtomType | PromiseLike<AtomType>) => void;
type RejectFn = (reason?: any) => void;
type PromiseStore<AtomType> = {
  resolve: ResolveFn<AtomType>;
  reject: RejectFn;
};

export type BatchedAsyncAtomFamily<AtomType> = (
  id: string,
  initialValue?: AtomType | Promise<AtomType>,
) => WritableAtom<AtomType | Promise<AtomType>, [AtomType | Promise<AtomType>], Promise<AtomType>>;

/**
 * This atom works similarly to the jotai `[atomFamily](https://jotai.org/docs/utilities/family)`,
 * but allows passing in default values under the hood as well creating utilities to batches async
 * requests to some async source (e.g. an API).
 *
 * One small constraint of this atom is that you cannot use undefined as a possible AtomType.
 * In the case you want to show no value, use null, not undefined.
 * Using undefined will result in buggy behavior
 */
export default function datastore<AtomType, Param>(
  props: IBatchAsyncAtomFamilyProps<AtomType, Param>,
) {
  const BATCH_SIZE = props.batchSize ?? 100;
  const THROTTLE_TIMEOUT = props.throttleOptions?.timeout ?? 50;

  // This atom is used to store the promises that are waiting to be resolved
  const storeAtom = atom(getDefaultStore());

  // This stores the promises that are waiting to be resolved. it's a scoped local value.
  const _promises: Map<string, { promise: PromiseStore<AtomType>; param: Param }> = new Map();

  const throttleLoadPromisesCallback = _.throttle(
    function callLoadPromisesAtom(store: ReturnType<typeof getDefaultStore>) {
      store.set(_loadPromisesAtom);
    },
    THROTTLE_TIMEOUT,
    {
      trailing: props.throttleOptions?.trailing ?? true,
      leading: props.throttleOptions?.leading ?? false,
    },
  );

  // This action atom is used to throttle the loading of the promises so we don't emit too many fetch requests at once
  const _loadPromisesAtom = atom(null, async (get: Getter, _set: Setter) => {
    const promises = new Map(_promises);

    // Clear the promises so we don't fetch them again on the next load
    _promises.clear();

    if (promises.size > 0) {
      // Fetch promises in batches of 100 by default
      const fetchPromises: Array<Promise<void>> = [];

      // We use this set to track which of our requests have actually been fulfilled by the backend.
      // Values here should be removed when the corresponding fetch resolves.
      // E.g. if we query for 3 IDs, but the backend only returns results for the first 2, when we
      // get to the end of this function there will still be values in the set, meaning there was an error.
      const idsToResolve: Set<string> = new Set();

      for (let i = 0; i < promises.size; i += BATCH_SIZE) {
        const batchPromises = Array.from(promises.values())
          .slice(i, i + BATCH_SIZE)
          .map(({ param }) => param);
        batchPromises.forEach((param) => idsToResolve.add(props.paramToString(param)));

        fetchPromises.push(
          props.asyncFetchRequest(get(storeAtom).get, batchPromises).then((response) => {
            response.forEach((responseItem) => {
              const responseItemId = props.getId(responseItem);
              idsToResolve.delete(responseItemId);
              promises.get(responseItemId)?.promise.resolve(responseItem);
            });
          }),
        );
      }

      await Promise.allSettled(fetchPromises);

      if (idsToResolve.size > 0) {
        const message = `Some ids were not resolved in batchedAsyncAtomFamily.`;
        console.warn(
          `${message}. Did you forget to optimistically update something in the ${props.debugPrefix} familyAtom?`,
          { context: { unresolvedIds: Array.from(idsToResolve) } },
        );

        // We have two options here. We can reject the promise.
        for (const id of Array.from(idsToResolve)) {
          promises
            .get(id)
            ?.promise.reject(
              new Error(`Failed to fetch ${props.debugPrefix} batched item with id: ${id}`),
            );
        }
      }
    }
  });

  // This function is used to batch the items. It returns a promise that resolves when the item is loaded
  async function batchItem(param: Param, store: ReturnType<typeof getDefaultStore>) {
    const paramString = props.paramToString(param);
    let resolveFn: ResolveFn<AtomType> = () => {};
    let rejectFn: RejectFn = () => {};

    const promise = new Promise<AtomType>((resolve, reject) => {
      resolveFn = resolve;
      rejectFn = reject;
    });

    _promises.set(paramString, {
      promise: {
        resolve: resolveFn,
        reject: rejectFn,
      },
      param,
    });

    throttleLoadPromisesCallback(store);

    return promise;
  }

  type NewValueType =
    | AtomType
    | Promise<AtomType>
    | ((previousValue: AtomType) => AtomType)
    | typeof REFRESH_WITH_SUSPENSE
    | typeof REFRESH_SILENTLY;

  return atomFamily(
    (param: Param, initialValue?: AtomType | Promise<AtomType>) => {
      const _valueAtom = atom<AtomType | Promise<AtomType> | undefined>(initialValue);

      // This atom is used to store the value of the atom.
      const resultAtom = atom<
        AtomType | Promise<AtomType>,
        [NewValueType],
        AtomType | Promise<AtomType>
      >(
        (get) => {
          const _newAtomValue = get(_valueAtom);

          if (_newAtomValue !== undefined) {
            return _newAtomValue;
          }

          if (initialValue !== undefined) {
            return initialValue;
          }

          return batchItem(param, get(storeAtom));
        },
        async (get, set, newValue: NewValueType) => {
          if (newValue === REFRESH_WITH_SUSPENSE) {
            const result = batchItem(param, get(storeAtom));
            set(_valueAtom, result);
            return result;
          } else if (newValue === REFRESH_SILENTLY) {
            const result = await batchItem(param, get(storeAtom));
            set(_valueAtom, result);
            return result;
          } else if (newValue instanceof Function) {
            const result = newValue(await get(resultAtom));
            set(_valueAtom, result);
            return result;
          } else {
            set(_valueAtom, newValue);
            return newValue;
          }
        },
      );

      resultAtom.debugLabel = `${props.debugPrefix ?? 'atomFamilyNode'}:${props.paramToString(param)}`;

      return resultAtom;
    },
    (a, b) => props.paramToString(a) === props.paramToString(b),
  );
}