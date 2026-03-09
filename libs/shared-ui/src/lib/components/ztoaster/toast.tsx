import { toast, Slide } from 'react-toastify';

type ToastType = 'success' | 'error';

export const notify = (
  toastInstance: typeof toast,
  message: string,
  type: ToastType
) => {
  const isSuccess = type === 'success';

  toastInstance[type](
    <div className="flex items-center gap-4">
      <div
        className={`h-12 w-1 rounded-full ${
          isSuccess ? 'bg-emerald-400' : 'bg-rose-400'
        }`}
      />
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-gray-700">
          {isSuccess ? 'Success' : 'Error'}
        </span>
        <span className="text-[11px] font-bold text-gray-500 leading-snug">
          {message}
        </span>
      </div>
    </div>,
    {
      position:  'top-center',
      autoClose: 10000, // ⏱️ 1 minute
      hideProgressBar: false,
      closeButton: true,
      transition: Slide,
      pauseOnHover: true,
      draggable: true,

      className: `
        !relative
        !rounded-2xl
        !px-5 !py-4
        !backdrop-blur-xl
        !border
        !shadow-2xl
        !overflow-hidden
        !min-w-[340px]
        ${
          isSuccess
            ? '!bg-gradient-to-r from-emerald-500/15 to-green-400/5 !border-emerald-400/30'
            : '!bg-gradient-to-r from-rose-500/15 to-red-400/5 !border-rose-400/30'
        }
      `,

      bodyClassName: '!p-0 !m-0',
      progressClassName: `
        !h-[3px]
        !absolute
        !bottom-0
        !left-0
        !right-0
        !rounded-b-2xl
        ${
          isSuccess
            ? '!bg-gradient-to-r from-emerald-400 to-green-500'
            : '!bg-gradient-to-r from-rose-400 to-red-500'
        }
      `,
    }
  );
};
