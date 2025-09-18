import type { Driver } from "../types"

const mockServer = {
   getDriverByID: async (id: number) => {
    return {
        id,
        label: `Driver ${id}`,
        value: `driver${id}`,
        timestamp: new Date()
    }
  },

  getDriversByIds: async (ids: number[]) => {
    const results: Driver[] = []
    for (const id of ids) {
        if (id > 5 && Math.random() < 0.1) {
           continue;
        }
        results.push(await new Promise(resolve => setTimeout(resolve, Math.random() * 3000)).then(() => mockServer.getDriverByID(id)))
    }
    return results
  }
}

export default mockServer