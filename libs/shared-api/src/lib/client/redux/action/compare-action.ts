export const ADD_EMFI_CODE = 'ADD_EMFI_CODE';
export const DELETE_EMFI_CODE = 'DELETE_EMFI_CODE';
export const ADD_MORE_AMFI_CODE = 'ADD_MORE_AMFI_CODE';

export function addEmfiCodes(payload: any) {
  return {
    type: ADD_EMFI_CODE,
    payload,
  };
}

export function deleteEmfiCode(payload: any) {
  return {
    type: DELETE_EMFI_CODE,
    payload,
  };
}

export function addMoreAmfiCodes(payload: any) {
  return {
    type: ADD_MORE_AMFI_CODE,
    payload,
  };
}
