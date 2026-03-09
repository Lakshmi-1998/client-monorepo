import { useState, useEffect, useCallback, useRef } from 'react';
 const Labels = {
  enterValidPan: 'Please enter a valid PAN No',
  enterValidIfscCode: 'Please enter a IFSC code',
  enterValidEmail: 'Enter valid Email',
  enterValidMobile: 'Please enter a valid Mobile No. starts with 6,7,8,9',
  enterValidIFSC: 'Please enter a valid IFSC',
  enterValidAccountNumber: 'Please enter a valid Account Number',
  accountNumMatchFailed: 'Account No and Confirm Account No does not match',
  enterValidPin: 'Please enter a valid Pincode',
  required: ' required',
};
export const isNotEmpty = (
  val: string | number | boolean | object | null | undefined
) => {
  if (val != undefined && val != null && val != '' && val != 'null')
    return true;

  return false;
};

export const getLimitedContent = (content: string, wordLimit: number) => {
  if (typeof content === 'string') {
    if (content.length > wordLimit) {
      return content.slice(0, wordLimit) + '...';
    }
  }
  return content;
};

export const numberFormatter = (val: unknown): string => {
  if (typeof val !== 'number' || isNaN(val)) return '0';

  if (val >= 10000000) return (val / 10000000).toFixed(2) + ' Cr';
  if (val >= 100000) return (val / 100000).toFixed(2) + ' Lac';
  if (val >= 1000) return (val / 1000).toFixed(2) + ' K';

  return val.toString();
};

export const requiredValidator = (
  value:
    | unknown
    | string
    | number
    | object
    | string[]
    | number[]
    | boolean[]
    | null
    | undefined
) => {
  if (value === undefined || value === null || value == '') {
    return Labels.required; // Check for undefined or null
  }
  if (typeof value === 'string') {
    return value.trim() === '' ? Labels.required : ''; // Check for empty string after trimming
  }
  if (typeof value === 'number') {
    return value === 0 ? Labels.required : ''; // Check that the number is not 0
  }

  if (typeof value === 'object') {
    return Object.keys(value).length === 0 ? Labels.required : ''; // Check for empty object
  }

  if (value && Array.isArray(value)) {
    return value.length === 0 ? Labels.required : ''; // Ensure the array is not empty
  }

  return '';
};

export const preventFirstSpace = (input: string) => {
  if (input.length > 0 && input[0] === ' ') {
    return input.trimStart(); // Remove leading spaces
  }
  return input;
};

export const emailValidator = (email: string) => {
  const re = /\S+@\S+\.\S+/;
  if (!email || email.length <= 0) return Labels.required;
  if (!re.test(email)) {
    return Labels.enterValidEmail;
  }
  return '';
};

export const phoneValidation = (phone: string) => {
  if (!phone || phone.length <= 0) return Labels.required;
  const phoneno = /^\(?([6-9]{1})\)?[-. ]?([0-9]{4})[-. ]?([0-9]{5})$/;
  if (!phoneno.test(phone)) {
    return Labels.enterValidMobile;
  }
  return '';
};

export const pinCodeValidator = (value: string) => {
  const re = /^[0-9]{6}$/;
  if (!value || value.length <= 0) return Labels.required;
  if (!re.test(value)) return Labels.enterValidPin;
  return '';
};

export const IFSCValidator = (value: string) => {
  const re = /^[A-Za-z]{4}[a-zA-Z0-9]{7}$/;
  if (!value || value.length <= 0) return Labels.required;
  if (!re.test(value)) return Labels.enterValidIFSC;
  return '';
};

export const accountNoValidator = (value: string) => {
  const re = /^\d{9,18}$/;
  if (!value || value.length <= 0) return Labels.required;
  if (!re.test(value)) return Labels.enterValidAccountNumber;
  return '';
};

export const confirmAccountNoValidator = (value: string, account: string) => {
  const re = /^\d{9,18}$/;
  if (!value || value.length <= 0) return Labels.required;
  if (!re.test(value)) return Labels.enterValidAccountNumber;
  if (value != account) return Labels.accountNumMatchFailed;
  return '';
};

export const panValidator = (value: string) => {
  const re = /^([a-zA-Z]){5}([0-9]){4}([a-zA-Z]){1}?$/;
  if (!value || value.length <= 0) return Labels.required;
  if (!re.test(value)) return Labels.enterValidPan;
  return '';
};

export const numbersOnly = (value: string) => {
  if (value != undefined) {
    return value.replace(/[^\d]/g, '');
  }
  return '';
};

export const alphabetOnly = (value: string) => {
  if (value !== undefined) {
    return value.toString().replace(/[^A-Za-z\s]/g, '');
  }
  return '';
};

export const IFSCValid = (value: string) => {
  const re = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  if (!value || value.length <= 0) return Labels.required;
  if (!re.test(value)) return Labels.enterValidIfscCode;
  return '';
};

export const alphabetAndSpace = (value: string) => {
  if (value !== undefined) {
    return value.toString().replace(/[^A-Za-z\s]/g, '');
  }
  return '';
};

export const alphabetWithoutSpace = (value: string) => {
  if (value !== undefined) {
    return value.replace(/\s/g, '');
  }
  return '';
};

export const alphabetNumberAndSpace = (value: string) => {
  if (value !== undefined) {
    return value.toString().replace(/[^A-Za-z0-9\s]/g, '');
  }
  return '';
};

export const passwordValidator = (password: string) => {
  if (!password || password.length <= 0) {
    return Labels.required; // or 'Please Enter Password'
  }

  if (password.length < 8) {
    return 'Password is too short';
  }

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]/.test(password);

  const conditions = [hasUpperCase, hasLowerCase, hasNumber, hasSymbol];
  const validConditions = conditions.filter(Boolean).length;

  if (validConditions < 4) {
    return 'Password must be 8 characters with at least one uppercase, one lowercase, one number, and one symbol';
  }

  return '';
};

export const useCountdown = (
  countdownTime: number,
  interval: number | null = 1000
): [number, () => void] => {
  const initialCounter = Math.max(countdownTime, 0);

  const [counter, setCounter] = useState(initialCounter);

  let intervalDelay: number | null = interval;
  if (interval && counter < 1) {
    intervalDelay = interval * counter;
  }

  useEffect(() => {
    setCounter(initialCounter);
  }, [initialCounter]);

  useInterval(
    () => {
      setCounter(Math.max(counter - 1, 0));
    },
    counter !== 0 ? intervalDelay : null
  );

  const restart = useCallback(
    () => setCounter(initialCounter),
    [initialCounter]
  );

  return [counter, restart];
};

export function useInterval(callback: () => void, delay: number | null = 1000) {
  const savedCallback = useRefValue(callback);
  useEffect(() => {
    function tick() {
      savedCallback.current();
    }

    if (delay !== null) {
      const id = setInterval(tick, delay);
      return (): void => clearInterval(id);
    }
    return;
  }, [delay, savedCallback]);
}

export function useRefValue<T>(value: T) {
  const savedValue = useRef(value);
  savedValue.current = value;
  return savedValue;
}
