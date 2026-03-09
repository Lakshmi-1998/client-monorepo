import * as React from 'react';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

interface ZCustomPopupProps {
  openPopup?: boolean;
  popupData?: any;
  handleClose: any;
}
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));
type Section = {
  heading: string;
  content: string;
};
export function ZPopup({
  openPopup,
  popupData,
  handleClose,
}: ZCustomPopupProps) {
  const [open, setOpen] = React.useState(openPopup);
  React.useEffect(() => {
    setOpen(openPopup);
  }, [openPopup]);

  function formatApiContent(apiResponse: string): string {
    const lines = apiResponse
      ?.split('\n')
      ?.filter((line) => line?.trim() !== '');
    const sections: Section[] = [];
    let currentHeading: string | null = null;

    lines?.forEach((line) => {
      if (/^[A-Z\s*]+$/.test(line?.trim()) && !line?.trim()?.startsWith('*')) {
        currentHeading = line?.trim()?.replace(/^\* /, '')?.replace(/\*$/, '');
        sections.push({ heading: currentHeading, content: '' });
      } else if (currentHeading) {
        sections[sections.length - 1].content += line?.trim() + ' ';
      }
    });

    return sections
      ?.map(
        (sec) =>
          `<h3 style="font-weight: bold;">${
            sec.heading
          }</h3><p>${sec.content?.trim()}</p>`
      )
      ?.join('');
  }
  return (
    <div className="flex flex-col w-full">
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={openPopup || false}
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          {popupData?.cardHeading || ''}
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <div
            dangerouslySetInnerHTML={{
              __html: formatApiContent(popupData?.cardContent || ''),
            }}
          ></div>
        </DialogContent>
      </BootstrapDialog>
    </div>
  );
}
