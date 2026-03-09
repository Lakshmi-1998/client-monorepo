'use client';
import {
  IFormData,
  normalizeCmsImage,
  useSubmitFormData,
} from '@corpcare/shared-api';
import { notify } from '@corpcare/shared-ui';
import * as yup from 'yup';
import { createYupSchema } from '../../utils/createYupSchema';
import { IContactUsForm } from '@corpcare/shared-api';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import classNames from 'classnames';
import { SpinnerIcon, apiError } from '@corpcare/shared-ui';
import { toast } from 'react-toastify';
import FormLabel from '@mui/material/FormLabel';
import Fab from '@mui/material/Fab';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import { useState } from 'react';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { TbMessageReport } from 'react-icons/tb';
import BranchesSection from './CommonCard';
import Image from 'next/image';
import FeedBack from '../../../public/images/Feedback-rafiki.png';
import Tooltip from '@mui/material/Tooltip';
import BranchCard from './BranchCard';

export function ContactUsForm({ data }: { data?: IContactUsForm }) {
  const image = normalizeCmsImage(data?.image);
  const form = data?.formContactUs?.data?.attributes;
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [title, setTitle] = useState('');
  const [titleDescription, setTitleDescription] = useState('');
  const [isRequestSuccess, setIsSuccess] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [titleError, setTitleError] = useState('');
  const [titleDescriptionError, setTitleDescriptionError] = useState('');
  const [showFooter, setShowFooter] = useState(true);
  const yupSchema = form?.inputs?.reduce(createYupSchema, {});
  const formSchema = yup.object().shape(yupSchema);
  type formFields = yup.InferType<typeof formSchema>;
  const { mutate, isLoading, isSuccess } = useSubmitFormData();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<formFields>({
    resolver: yupResolver(formSchema),
  });

  const handleFormSubmit = (data: any) => {
    const payload: IFormData = {
      token: 'contact-us-form',
      formName: 'contact-us-form',
      data: data,
      formOrigin: 'contact-us',
    };
    mutate(payload, {
      onSuccess() {
        notify(toast, 'Successfully Submitted Details', 'success');
      },
      onError(error: any) {
        notify(
          toast,
          error?.response?.data?.error || error.error || apiError,
          'error'
        );
      },
    });
  };
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setEmailError(''); // clear error on typing
  };
  const handleNameChange = (e) => {
    setName(e.target.value);
    setNameError(''); // clear error on typing
  };
  const handlePhoneChange = (e) => {
    setPhone(e.target.value);
    setPhoneError(''); // clear error on typing
  };
  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    setTitleError(''); // clear error on typing
  };
  const handleTitleDescriptionChange = (e) => {
    setTitleDescription(e.target.value);
    setTitleDescriptionError(''); // clear error on typing
  };
  // Email Regex for validation
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Phone Regex (optional, 10 digits)
  const validatePhone = (phone) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(phone);
  };

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    let isValid = true;

    if (!email) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email');
      isValid = false;
    }

    if (!name.trim()) {
      setNameError('Name is required');
      isValid = false;
    }

    if (!phone) {
      setPhoneError('Phone number is required');
      isValid = false;
    } else if (!validatePhone(phone)) {
      setPhoneError('Enter a valid 10-digit phone number');
      isValid = false;
    }

    if (!title.trim()) {
      setTitleError('Complaint title is required');
      isValid = false;
    }

    if (!titleDescription.trim()) {
      setTitleDescriptionError('Description is required');
      isValid = false;
    }

    if (isValid) {
      // alert("Form submitted successfully!");
      let data = {
        message: titleDescription,
        phone: Number(phone),
        email: email,
        name: name,
        title: title,
      };
      const payload: IFormData = {
        token: 'contact-us-form',
        formName: 'complaint-us-form',
        data: data,
        formOrigin: 'complaint-us',
      };
      mutate(payload, {
        onSuccess() {
          notify(toast, 'Successfully Submitted Details', 'success');
          handleReset();
          handleClose();
          setIsSuccess(true);
        },
        onError(error: any) {
          setIsSuccess(false);
          notify(
            toast,
            error?.response?.data?.error || error.error || apiError,
            'error'
          );
        },
      });
    }
  };
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleReset = () => {
    // Clear all input fields
    setEmail('');
    setName('');
    setPhone('');
    setTitle('');
    setTitleDescription('');

    // Clear all error messages
    setEmailError('');
    setNameError('');
    setPhoneError('');
    setTitleError('');
    setTitleDescriptionError('');
  };
  const handleClickArrow = () => {
    setShowFooter(!showFooter);
  };
  return (
    <div className="bg-white  relative">
      {data?.miscellaneousFigure?.map((item, index) => {
        const figure = normalizeCmsImage(item?.figure);

        return (
          <div
            key={index}
            className={classNames(
              'absolute',
              item?.alignment === 'Top-Left' && 'top-0 left-0',
              item?.alignment === 'Top-Right' && 'top-0 right-0',
              item?.alignment === 'Bottom-Left' && 'bottom-0 left-0',
              item?.alignment === 'Bottom-Right' && 'bottom-0 right-0',
              item?.alignment === 'Center-Left' && 'bottom-1/2 left-0',
              item?.alignment === 'Center-Right' && 'bottom-1/2 right-0'
            )}
          >
            <img
              src={figure?.url}
              alt={figure?.alternativeText || 'Contact Us'}
              className="object-cover w-auto h-auto"
            />
          </div>
        );
      })}
      <div className="flex flex-col lg:flex-row container mx-auto gap-y-10 lg:p-10 p-5">
        <div className="flex-1 flex justify-start items-center ">
          <div
            style={{
              backgroundImage: `url(${image?.url})`,
              backgroundSize: 'cover',
            }}
            className="h-[29.375rem] w-full lg:h-[40.375rem] lg:w-[28.75rem] 
                    flex flex-col justify-end items-center
                    rounded-md
                    pb-10 "
          >
            <h2 className="w-[11.125rem] lg:w-auto text-2xl lg:text-[1.75rem] tracking-[0.02em] text-white text-center font-medium">
              {data?.heading}
            </h2>
            <h3 className="text-base lg:text-lg tracking-[0.02em] text-white text-center">
              {data?.subheading}
            </h3>
          </div>
        </div>
        <div className="flex-1">
          <div className="lg:col-span-1 col-span-4 order-1 lg:order-2">
            <section className="border bg-white rounded-lg mb-12 lg:mb-8">
              <h1 className="text-[#191919] tracking-[0.02em] text-lg lg:text-xl font-medium lg:!leading-[30px] bg-lighter py-4 lg:py-6 px-5 lg:px-8 border-b">
                {form?.title}
              </h1>
              {/* // <h1 className="text-[#191919] tracking-[0.02em] text-lg lg:text-xl font-medium lg:!leading-[30px] bg-lighter py-4 lg:py-6 px-5 lg:px-8">
                //   Form Submitted
                // </h1> */}
              {isSuccess ? (
                <SuccessCard></SuccessCard>
              ) : (
                <form
                  onSubmit={handleSubmit(handleFormSubmit)}
                  className={classNames(
                    'mx-auto p-5 lg:p-7',
                    isLoading ? 'animate-pulse' : ''
                  )}
                >
                  <div className="grid  grid-cols-2 gap-6">
                    {form?.inputs?.map((input, index) => {
                      const name = input?.name;
                      return (
                        <label className="col-span-2" key={index}>
                          <span className="Label ">{input?.label}</span>
                          {input?.type === 'textarea' ? (
                            <textarea
                              {...register(`${input?.name}`)}
                              placeholder={input?.placeholder}
                              className={classNames(
                                'Input h-28',
                                errors &&
                                  errors[`${name}`] &&
                                  'border-brandError'
                              )}
                            />
                          ) : (
                            <input
                              type={input?.type}
                              {...register(`${input?.name}`)}
                              placeholder={input?.placeholder}
                              className={classNames(
                                'Input',
                                errors &&
                                  errors[`${name}`] &&
                                  'border-brandError'
                              )}
                            />
                          )}

                          <span className="FieldError">
                            {!!errors[`${name}`]?.message?.toString() &&
                              errors[`${name}`]?.message?.toString()}
                          </span>
                        </label>
                      );
                    })}
                    {/* <div> */}

                    <button
                      className={classNames(
                        'Button col-span-2 uppercase',
                        form?.button?.theme === 'primary' && 'Button',
                        form?.button?.theme === 'secondary' && 'OutlineButton'
                      )}
                      type="submit"
                      disabled={isLoading}
                    >
                      {form?.button?.label}
                      {isLoading && (
                        <SpinnerIcon className="w-6 h-6 text-white animate-spin fill-brand inline-flex ml-2" />
                      )}
                    </button>
                    {/* <button className='OutlineButton' onClick={handleReset}> CLEAR</button> */}
                    {/* </div> */}
                  </div>
                </form>
              )}
            </section>
          </div>
        </div>
      </div>
      {/* <div style={{ display: "grid", gridTemplateColumns: "45% 50%", }}> */}
      {!showFooter ? (
        <BranchesSection onClick={handleClickArrow}></BranchesSection>
      ) : (
        <BranchCard onClick={handleClickArrow}></BranchCard>
      )}

      <Dialog onClose={handleClose} open={open}>
        <DialogTitle
          sx={{ m: 0, p: 2 }}
          style={{
            backgroundColor: '#2F2F2F',
            color: 'white',
            paddingTop: 10,
            paddingBottom: 10,
          }}
          id="customized-dialog-title"
        >
          Report Issue
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'white',
          })}
        >
          <CloseIcon />
        </IconButton>
        {isRequestSuccess ? (
          <SuccessCard></SuccessCard>
        ) : (
          <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="space-y-4 px-4 py-4">
              {/* Personal Info (no heading) */}
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                <div className="space-y-3">
                  <div>
                    <label className="mb-0.5 block text-[11px] font-medium text-slate-500">
                      Name
                    </label>
                    <input
                      type="text"
                      onChange={handleNameChange}
                      placeholder="Name"
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs
                       focus:border-brand focus:ring-1 focus:ring-brand/30
                       dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                    />
                    <p className="mt-0.5 text-[11px] text-red-600">
                      {nameError}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div>
                      <label className="mb-0.5 block text-[11px] font-medium text-slate-500">
                        Email
                      </label>
                      <input
                        type="text"
                        onChange={handleEmailChange}
                        placeholder="Email"
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs
                         focus:border-brand focus:ring-1 focus:ring-brand/30
                         dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                      />
                      <p className="mt-0.5 text-[11px] text-red-600">
                        {emailError}
                      </p>
                    </div>

                    <div>
                      <label className="mb-0.5 block text-[11px] font-medium text-slate-500">
                        Phone
                      </label>
                      <input
                        type="text"
                        onChange={handlePhoneChange}
                        placeholder="Phone"
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs
                         focus:border-brand focus:ring-1 focus:ring-brand/30
                         dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                      />
                      <p className="mt-0.5 text-[11px] text-red-600">
                        {phoneError}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Complaint Info (heading kept) */}
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                <h3 className="mb-2 text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">
                  Complaint Info
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="mb-0.5 block text-[11px] font-medium text-slate-500">
                      Title
                    </label>
                    <select
                      value={title}
                      onChange={handleTitleChange}
                      name="complaintType"
                      className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs
                       focus:border-brand focus:ring-1 focus:ring-brand/30
                       dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <option value="">-- Select --</option>
                      <option value="Investments">Investments</option>
                      <option value="Reports">Reports</option>
                      <option value="Transactions">Transactions</option>
                      <option value="other">Other</option>
                    </select>
                    <p className="mt-0.5 text-[11px] text-red-600">
                      {titleError}
                    </p>
                  </div>

                  <div>
                    <label className="mb-0.5 block text-[11px] font-medium text-slate-500">
                      Issue
                    </label>
                    <textarea
                      id="complaintDetails"
                      rows={2}
                      onChange={handleTitleDescriptionChange}
                      placeholder="Describe issue..."
                      className="w-full resize-none rounded-md border border-slate-300 px-3 py-1.5 text-xs
                       focus:border-brand focus:ring-1 focus:ring-brand/30
                       dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                    />
                    <p className="mt-0.5 text-[11px] text-red-600">
                      {titleDescriptionError}
                    </p>
                  </div>
                </div>
              </div>

              {/* Consent */}
              <div
                className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-600
                    dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
              >
                I agree to share my information for complaint resolution
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 border-t border-slate-200 pt-3 dark:border-slate-700">
                <button
                  type="submit"
                  onClick={handleComplaintSubmit}
                  className={classNames(
                    'rounded-full border border-brand bg-brand px-6 py-1.5 text-xs font-semibold text-white transition hover:-translate-y-0.5',
                    form?.button?.theme === 'secondary' &&
                      'bg-transparent text-brand'
                  )}
                >
                  Submit
                  {isLoading && (
                    <SpinnerIcon className="ml-1 h-4 w-4 animate-spin" />
                  )}
                </button>

                <button
                  onClick={handleReset}
                  className="rounded-full border border-slate-300 px-5 py-1.5 text-xs font-medium text-slate-600
                   hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        )}
      </Dialog>
      <Tooltip title="Complaint Form" placement="top">
        <Fab
          aria-label="add"
          onClick={handleClickOpen}
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            backgroundColor: '#bd8f3e',
            color: 'white',
          }}
        >
          <TbMessageReport style={{ fontSize: 'x-large' }} />
        </Fab>
      </Tooltip>
      {/* </div> */}
    </div>
  );
}

function SuccessCard() {
  return (
    <div
      className="grid grid-cols-[60%_40%]"
      style={{
        margin: '2%',
        marginTop: '2%',
        boxShadow: 'rgba(0, 0, 0, 0.15) 0px 5px 15px 0px',
        borderRadius: 10,
      }}
    >
      <div className="p-3 flex flex-col gap-2">
        <div style={{ fontSize: 'x-large' }}>Thank you for reaching out!</div>

        {/* <div style={{ fontSize: "medium", textAlign: "center" }}>File Submited successfully...</div> */}
        <p style={{ fontSize: 'smaller', color: '#7a7a7a' }}>
          We’ve received your message and our team will get back to you shortly.
          Expect a response within 24–48 hours.
        </p>

        <div style={{ fontSize: 'small', color: '#7a7a7a' }}>
          For further details ,contact team
        </div>
        {/* <div className='flex flex-row gap-2 text-[#bd8f3e]'>
          <span>✆</span>
          <span>333333333333</span>
        </div> */}
        <div className="flex flex-row gap-2 text-[#bd8f3e]">
          <span>🖂</span>
          <span>contact@corpcare.co.in</span>
        </div>
      </div>
      <div
        className=" bg-[#bd8f3e]"
        style={{ borderTopRightRadius: 10, borderBottomRightRadius: 10 }}
      >
        <Image
          src={FeedBack}
          alt="Feedback"
          style={{ borderTopRightRadius: 10, borderBottomRightRadius: 10 }}
        ></Image>
      </div>
    </div>
  );
}
