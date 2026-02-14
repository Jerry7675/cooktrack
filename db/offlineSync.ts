import NetInfo from "@react-native-community/netinfo";
import { saveData, getData, removeData } from "./asyncStorage";
import { insertData } from "./supabaseDb";

export const syncData = async (table: string, key: string) => {
  const netState = await NetInfo.fetch();
  if (netState.isConnected) {
    const offlineData = await getData(key);
    if (offlineData) {
      await insertData(table, offlineData);
      await removeData(key);
    }
  }
};

export const saveOffline = async (key: string, data: any) => {
  await saveData(key, data);
};
