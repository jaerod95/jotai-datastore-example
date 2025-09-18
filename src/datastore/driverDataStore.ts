import datastore from './datastore';
import mockServer from '../mockServer/mockServer';
import type { Driver } from '../types';

const driverDataStore = datastore<
  Driver,
  number
>({
  asyncFetchRequest: async (_get, params) => {
    return mockServer.getDriversByIds(params);
  },
  paramToString: (param) => param.toString(),
  getId: (item) => item.id.toString(),
  debugPrefix: 'Driver',
});

export default driverDataStore;