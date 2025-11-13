const setItemToLocalStorage = (name: string, val: any) => {
  localStorage.setItem(name, JSON.stringify(val));
};

export default setItemToLocalStorage;
