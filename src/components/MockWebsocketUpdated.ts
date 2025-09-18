import { useEffect, useState } from "react";
import driverDataStore from "../datastore/driverDataStore";
import { getDefaultStore } from "jotai";

function MockWebsocketUpdated() {
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setEnabled(true);
        }, 100);
    }, []);

    useEffect(() => {
        if (enabled) {
           setInterval(() => {
            const iter = driverDataStore.getParams();
            for (const param of iter) {
                if (Math.random() < 0.3) {
                    console.log("Refreshing driver", param);
                    getDefaultStore().set(driverDataStore(param), (prev) => {
                        prev.timestamp = new Date();
                        return {...prev};
                    })
                }
            }
            console.log(driverDataStore.getParams());
           }, 2000);
        }
    }, [enabled]);

    return null;
}

export default MockWebsocketUpdated;