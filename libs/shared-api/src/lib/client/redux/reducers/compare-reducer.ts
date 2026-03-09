import {
  ADD_EMFI_CODE,
  DELETE_EMFI_CODE,
  ADD_MORE_AMFI_CODE,
} from '../action/compare-action';

interface IEmfiCodeArraySchema {
  amfi_code: string[];
}

const initState: IEmfiCodeArraySchema = {
  amfi_code: [],
};

export const compareReducer = (
  store = initState,
  { type, payload }: { type: string; payload: string }
) => {
  switch (type) {
    case ADD_EMFI_CODE: {
      const tempArr = [...store.amfi_code];

      if (store?.amfi_code.length >= 3) {
        tempArr.splice(0, 1);
        tempArr.push(payload);
        return { ...store, amfi_code: tempArr };
      } else {
        tempArr.push(payload);
        return { ...store, amfi_code: tempArr };
      }
    }
    case DELETE_EMFI_CODE: {
      const findIndexOf = store.amfi_code.indexOf(payload);
      const TempEmfiCodeArray = [...store.amfi_code];

      if (findIndexOf !== -1) {
        TempEmfiCodeArray.splice(findIndexOf, 1);
        return { ...store, amfi_code: TempEmfiCodeArray };
      } else {
        return store;
      }
    }
    case ADD_MORE_AMFI_CODE: {
      return {
        amfi_code: [...payload],
      };
    }

    default: {
      return store;
    }
  }
};
