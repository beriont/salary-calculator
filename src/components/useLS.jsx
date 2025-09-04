const setElem = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

const getElem = (key) => {
const storage = localStorage.getItem(key);
return storage ? JSON.parse(storage) : undefined;
};

const useLS = () => [setElem, getElem];

export default useLS;