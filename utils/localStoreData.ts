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
  let inStore = false;

  if (!store) {
    const storeArray = [itemObject];
    const itemJsonString = JSON.stringify(storeArray);
    localStorage.setItem("items", itemJsonString);
  } else {
    store.forEach((data) => {
      if (data.id === itemObject.id && data.type === itemObject.type) {
        if (data.quantity) {
          data.quantity++;
          inStore = true;
        }
      }
    });
    if (!inStore) store.push(itemObject);

    const toJsonString = JSON.stringify(store);
    localStorage.removeItem("items");
    localStorage.setItem("items", toJsonString);
  }
};

const updateLocalStore = (updateObject: Store) => {
  const store: Store[] | null = getLoocalStore();
  if (store)
    store
      .filter(
        (data) =>
          data.id === updateObject.id && data.type === updateObject.type,
      )
      .map((item) => {
        item.quantity = updateObject.quantity;
      });

  const toJsonString = JSON.stringify(store);
  localStorage.removeItem("items");
  localStorage.setItem("items", toJsonString);
};

export { getLoocalStore, addToLocalStore, updateLocalStore };
