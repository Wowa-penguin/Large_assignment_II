import Store from "@/types/store";

const getLoocalStore = (): Store[] | null => {
  const stringJsonData = localStorage.getItem("items");

  if (typeof stringJsonData != "string") {
    return null;
  }

  return JSON.parse(stringJsonData);
};

const addToLocalStore = (itemObject: Store) => {
  const store: Store[] | null = getLoocalStore();

  if (!store) {
    const storeArray = [itemObject];
    const itemJsonString = JSON.stringify(storeArray);
    localStorage.setItem("items", itemJsonString);
  } else {
    store.push(itemObject);
    const toJsonString = JSON.stringify(store);
    localStorage.removeItem("items");
    localStorage.setItem("items", toJsonString);
  }
};

export { getLoocalStore, addToLocalStore };
