// import { useState } from 'react';
// import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table';
// import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
// import 'tailwindcss/tailwind.css';
// import TablePagination from '@mui/material/TablePagination';
// import { TableSortLabel } from '@mui/material';
// import dayjs from 'dayjs';
// import './table.css';
// import { isNotEmpty, NoContentIcon } from '@corpcare/web/ui';
// import classNames from 'classnames';

// /** Type for column definition */
// interface Column {
//   header: string;
//   accessorKey: string;
//   Cell?: (row: any) => JSX.Element; // Optional custom cell rendering
// }

// /** Props type for CommonTable */
// interface CommonTableProps {
//   columns: Column[];
//   data: Record<string, any>[];
//   noBorderRadius?: boolean;
// }

// export const ZTable: React.FC<CommonTableProps> = ({
//   columns,
//   data,
//   noBorderRadius = false,
// }) => {
//   const [page, setPage] = useState<number>(0);
//   const [rowsPerPage, setRowsPerPage] = useState<number>(10);
//   const [order, setOrder] = useState<'asc' | 'desc'>('asc');
//   const [orderBy, setOrderBy] = useState<string>(columns[0]?.accessorKey || '');

//   /** Handle page change */
//   const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);

//   /** Handle rows per page change */
//   const handleChangeRowsPerPage = (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   /** Handle column sorting */
//   const handleRequestSort = (property: string) => {
//     setOrder(orderBy === property && order === 'asc' ? 'desc' : 'asc');
//     setOrderBy(property);
//   };

//   /** Sorting function */
//   const sortedData = [...data].sort((a, b) => {
//     if (!a[orderBy] || !b[orderBy]) return 0;
//     if (orderBy.toLowerCase().includes('date'))
//       return order === 'asc'
//         ? dayjs(a[orderBy]).unix() - dayjs(b[orderBy]).unix()
//         : dayjs(b[orderBy]).unix() - dayjs(a[orderBy]).unix();
//     return typeof a[orderBy] === 'string'
//       ? order === 'asc'
//         ? a[orderBy].localeCompare(b[orderBy])
//         : b[orderBy].localeCompare(a[orderBy])
//       : 0;
//   });

//   return (
//     <div className="container mx-auto">
//       <div
//         className={`${
//           noBorderRadius ? '' : 'rounded-lg'
//         } bg-white shadow-lg border border-brandLight`}
//       >
//         <Table className="w-full min-w-max border-none">
//           <Thead>
//             <Tr className="border-b border-brandLight">
//               {columns.map(({ header, accessorKey }) => (
//                 <Th
//                   key={accessorKey}
//                   // className="p-3  text-left text-sm font-bold"
//                   className="border-x-0 font-normal text-sm text-lightGray border-[1px] bg-lighter px-4 py-3"
//                   style={{ color: 'gray' }}
//                 >
//                   <TableSortLabel
//                     active={orderBy === accessorKey}
//                     direction={orderBy === accessorKey ? order : 'asc'}
//                     onClick={() => handleRequestSort(accessorKey)}
//                   >
//                     {header}
//                   </TableSortLabel>
//                 </Th>
//               ))}
//             </Tr>
//           </Thead>

//           <Tbody>
//             {data.length > 0 ? (
//               sortedData
//                 .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                 .map((item, index) => (
//                   <Tr key={index} className="hover:bg-gray-100 transition">
//                     {columns.map(({ accessorKey, Cell }) => (
//                       <Td
//                         key={accessorKey}
//                         className={classNames(
//                           'bg-white text-lightGray',
//                           'cursor-default',
//                           'border-x-0  text-xs p-4'
//                         )}
//                         // className=" p-2.5 text-gray-800 text-sm whitespace-nowrap"
//                       >
//                         {Cell
//                           ? Cell(isNotEmpty(item) ? item : 'hi')
//                           : isNotEmpty(item[accessorKey])
//                           ? accessorKey === 'business_type'
//                             ? item[accessorKey] === 'individual'
//                               ? 'Individual'
//                               : 'Non Individual'
//                             : accessorKey === 'entity_type'
//                             ? item[accessorKey] === 'advisory'
//                               ? 'Advisory'
//                               : 'Distributary'
//                             : item[accessorKey]
//                           : '-'}
//                       </Td>
//                     ))}
//                   </Tr>
//                 ))
//             ) : (
//               <Tr>
//                 <Td
//                   colSpan={columns.length}
//                   className="p-3 text-center text-gray-500"
//                 >
//                   <div className="flex flex-col items-center justify-center py-7">
//                     <NoContentIcon className="w-16 h-16 text-gray-400" />
//                     <h3 className="text-lg font-medium mt-2">No Data Found</h3>
//                   </div>
//                 </Td>
//               </Tr>
//             )}
//           </Tbody>
//         </Table>
//       </div>

//       {data.length > 10 && (
//         <TablePagination
//           component="div"
//           count={data.length}
//           page={page}
//           onPageChange={handleChangePage}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={handleChangeRowsPerPage}
//           className="mt-1"
//         />
//       )}
//     </div>
//   );
// };

// //access code

// // import { ZTable } from '@corpcare/web/ui';
// // const table = () => {
// //   const columns = [
// //     { header: 'Event', accessorKey: 'event' },
// //     { header: 'Date', accessorKey: 'date' },
// //     { header: 'Location', accessorKey: 'location' },
// //     { header: 'Organizer', accessorKey: 'organizer' },
// //     { header: 'Theme', accessorKey: 'theme' },
// //     { header: 'Agent', accessorKey: 'agent' },
// //   ];

// //   const data = [
// //     {
// //       event: 'Tablescon',
// //       date: '2019-04-09',
// //       location: 'East Annex',
// //       organizer: 'Super Friends',
// //       theme: 'Data Tables',
// //       agent: 'Coston Perkins',
// //     },
// //     {
// //       event: 'Capstone Data',
// //       date: '2019-05-19',
// //       location: '205 Gorgas',
// //       organizer: 'Data Underground',
// //       theme: 'Data Science',
// //       agent: 'Jason Phillips',
// //     },
// //   ];
// //   return <ZTable columns={columns} data={data} />;
// // };
// // export default table;

// import { useState } from 'react';
// import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table';
// import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
// import 'tailwindcss/tailwind.css';
// import TablePagination from '@mui/material/TablePagination';
// import { TableSortLabel, Tooltip } from '@mui/material';
// import dayjs from 'dayjs';
// import './table.css';
// import { isNotEmpty, NoContentIcon } from '@corpcare/web/ui';
// import classNames from 'classnames';

// /** Type for column definition */
// interface Column {
//   header: string;
//   accessorKey: string;
//   size?: string; // Tailwind width class (e.g., 'w-32')
//   limit?: number; // Word limit for truncation
//   Cell?: (row: any) => JSX.Element;
// }

// /** Props type for CommonTable */
// interface CommonTableProps {
//   columns: Column[];
//   data: Record<string, any>[];
//   noBorderRadius?: boolean;
//   textxs?: boolean;
//   nosort?: boolean;
// }

// export const ZTable: React.FC<CommonTableProps> = ({
//   columns,
//   data,
//   noBorderRadius = false,
//   textxs = false,
//   nosort= false,
// }) => {
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [order, setOrder] = useState<'asc' | 'desc'>('asc');
//   const [orderBy, setOrderBy] = useState<string>(columns[0]?.accessorKey || '');

//   /** Handle sorting */
//   const handleRequestSort = (property: string) => {
//     const isAsc = orderBy === property && order === 'asc';
//     setOrder(isAsc ? 'desc' : 'asc');
//     setOrderBy(property);
//   };

//   /** Sorting function */
//   const sortedData = [...data].sort((a, b) => {
//     if (!a[orderBy] || !b[orderBy]) return 0;
//     if (orderBy.toLowerCase().includes('date')) {
//       return order === 'asc'
//         ? dayjs(a[orderBy]).unix() - dayjs(b[orderBy]).unix()
//         : dayjs(b[orderBy]).unix() - dayjs(a[orderBy]).unix();
//     }
//     if (typeof a[orderBy] === 'number' && typeof b[orderBy] === 'number') {
//       return order === 'asc'
//         ? a[orderBy] - b[orderBy]
//         : b[orderBy] - a[orderBy];
//     }
//     return order === 'asc'
//       ? String(a[orderBy]).localeCompare(String(b[orderBy]))
//       : String(b[orderBy]).localeCompare(String(a[orderBy]));
//   });

//   return (
//     <div className="container mx-auto">
//       <div
//         className={`${
//           noBorderRadius ? '' : 'rounded-lg'
//         } bg-white shadow-lg border border-brandLight`}
//       >
//         <Table className="w-full min-w-max border-none ">
//           <Thead>
//             <Tr className="border-b border-brandLight sm:whitespace-nowrap
//             ">
//               {columns.map(({ header, accessorKey }) => (
//                 <Th
//                   key={accessorKey}
//                   className="text-left border-x-0 font-normal text-sm text-lightGray border-[1px] bg-lighter pt-3 pb-3 pr-1 pl-1"
//                   style={{ color: 'gray' }}
//                 >
//                  {nosort?  header:<TableSortLabel
//                     active={orderBy === accessorKey}
//                     direction={orderBy === accessorKey ? order : 'asc'}
//                     onClick={() => handleRequestSort(accessorKey)}
//                   >
//                     {header}
//                   </TableSortLabel>}
//                 </Th>
//               ))}
//             </Tr>
//           </Thead>
//           <Tbody>
//             {data.length > 0 ? (
//               sortedData
//                 .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                 .map((item, index) => (
//                   <Tr key={index} className="hover:bg-gray-100 transition">
//                     {columns.map(({ accessorKey, Cell, size, limit }) => {
//                       const content = isNotEmpty(item[accessorKey])
//                         ? String(item[accessorKey])
//                         : '-';
//                       const truncatedContent =
//                         limit && content.split(' ').length > limit
//                           ? content.split(' ').slice(0, limit).join(' ') + '...'
//                           : content;
//                       return (
//                         <Td
//                           key={accessorKey}
//                           // style={{ width: size }}
//                           className={classNames(
//                             // size,
//                             `bg-white text-lightGray cursor-default border-x-0 ${
//                               textxs ? 'text-xs' : 'text-sm'
//                             } pt-3 pb-3 pr-1 pl-1`
//                           )}
//                         >
//                           {Cell ? (
//                             Cell(isNotEmpty(item) ? item : '')
//                           ) : limit ? (
//                             <Tooltip title={content} arrow>
//                               <span>{truncatedContent}</span>
//                             </Tooltip>
//                           ) : isNotEmpty(item[accessorKey]) ? (
//                             accessorKey === 'business_type' ? (
//                               item[accessorKey] === 'individual' ? (
//                                 'Individual'
//                               ) : (
//                                 'Non Individual'
//                               )
//                             ) : accessorKey === 'entity_type' ? (
//                               item[accessorKey] === 'advisory' ? (
//                                 'Advisory'
//                               ) : (
//                                 'Distributary'
//                               )
//                             ) : (
//                               item[accessorKey]
//                             )
//                           ) : (
//                             '-'
//                           )}
//                         </Td>
//                       );
//                     })}
//                   </Tr>
//                 ))
//             ) : (
//               <Tr>
//                 <Td
//                   colSpan={columns.length}
//                   className="p-3 text-center text-gray-500"
//                 >
//                   <div className="flex flex-col items-center justify-center py-7">
//                     <NoContentIcon className="w-16 h-16 text-gray-400" />
//                     <h3 className="text-lg font-medium mt-2">No Data Found</h3>
//                   </div>
//                 </Td>
//               </Tr>
//             )}
//           </Tbody>
//         </Table>
//       </div>

//       {data.length > 10 && (
//         <TablePagination
//           component="div"
//           count={data.length}
//           page={page}
//           onPageChange={(_, newPage) => setPage(newPage)}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={(event) => {
//             setRowsPerPage(parseInt(event.target.value, 10));
//             setPage(0);
//           }}
//           className="mt-1"
//         />
//       )}
//     </div>
//   );
// };

import { useState } from 'react';
import { Table, Thead, Tbody, Tr, Th, Td } from 'react-super-responsive-table';
import 'react-super-responsive-table/dist/SuperResponsiveTableStyle.css';
import 'tailwindcss/tailwind.css';
import TablePagination from '@mui/material/TablePagination';
import { TableSortLabel, Tooltip } from '@mui/material';
import dayjs from 'dayjs';
import './table.css';
import { isNotEmpty, NoContentIcon } from '@corpcare/web/ui';
import classNames from 'classnames';

/** Type for column definition */
interface Column {
  header: string;
  accessorKey: string;
  size?: string|number; // Tailwind width class (e.g., 'w-32')
  limit?: number; // Word limit for truncation
  Cell?: (row: any) => JSX.Element;
}

/** Props type for CommonTable */
interface CommonTableProps {
  columns: Column[];
  data: Record<string, any>[];
  noBorderRadius?: boolean;
  textxs?: boolean;
  nosort?: boolean;
  isSelectedRow?: any;
}

export const ZTable: React.FC<CommonTableProps> = ({
  columns,
  data,
  noBorderRadius = false,
  textxs = false,
  nosort = false,
  isSelectedRow = '',
}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [orderBy, setOrderBy] = useState<string>(columns[0]?.accessorKey || '');

  /** Handle sorting */
  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  /** Sorting function */
  const sortedData = [...data].sort((a, b) => {
    const aValue = a[orderBy];
    const bValue = b[orderBy];

    // Handle null or undefined values
    if (aValue == null || bValue == null) return 0;

    // Check if sorting by date
    if (orderBy.toLowerCase().includes('date')) {
      return order === 'asc'
        ? dayjs(aValue).valueOf() - dayjs(bValue).valueOf()
        : dayjs(bValue).valueOf() - dayjs(aValue).valueOf();
    }

    // Check if both values are numbers
    if (!isNaN(aValue) && !isNaN(bValue)) {
      return order === 'asc' ? aValue - bValue : bValue - aValue;
    }

    // Default to string comparison (case-insensitive)
    return order === 'asc'
      ? String(aValue).localeCompare(String(bValue), undefined, {
          numeric: true,
          sensitivity: 'base',
        })
      : String(bValue).localeCompare(String(aValue), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
  });
  // {

  // }

  return (
    <div className="container mx-auto">
      <div
        className={`${
          noBorderRadius ? '' : 'rounded-lg'
        } bg-white  overflow-hidden`}
      >
        <Table className="w-full min-w-max border-none">
          <Thead>
            <Tr className="border-b  border-brandLight text-gray-100  text-sm ">
              {columns.map(({ header, accessorKey }) => (
                <Th
                  key={accessorKey}
                  className="text-left px-2 py-2.5 border-x-0 font-semibold text-sm text-gray-600  bg-[#F8FAFC]
"
                >
                  {nosort ? (
                    header
                  ) : (
                    <TableSortLabel
                      active={orderBy === accessorKey}
                       direction={orderBy === accessorKey ? order : 'asc'}
                      onClick={() => handleRequestSort(accessorKey)}
                    >
                      {header}
                    </TableSortLabel>
                  )}
                </Th>
              ))}
            </Tr>
          </Thead>
          <Tbody>
            {data.length > 0 ? (
              sortedData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <Tr
                    key={index}
                    className={`${
                      isSelectedRow === index + 1
                        ? 'bg-brand text-white'
                        : ' hover:bg-gray-100'
                    } transition border-b-2 border`}
                    style={{ borderBottom: '1px solid #ebebeb',backgroundColor:"white" }}
                  >
                    {columns.map(({ accessorKey, Cell, limit, size }) => {
                      const content = isNotEmpty(item[accessorKey])
                        ? String(item[accessorKey])
                        : '-';
                      const truncatedContent =
                        limit && content.split(' ').length > limit
                          ? content.split(' ').slice(0, limit).join(' ') + '...'
                          : content;
                      return (
                        <Td
                          key={accessorKey}
                          className={`px-2 py-2.5 text-gray-600 ${
                            textxs ? 'text-xs' : 'text-[12px]'
                          } ${
                            isSelectedRow === index + 1
                              ? 'text-white'
                              : 'text-gray-600'
                          }
                          `}
                          style={{ width: size }}
                        >
                          {Cell ? (
                            Cell(item)
                          ) : limit ? (
                            <Tooltip title={content} arrow>
                              <span>{truncatedContent}</span>
                            </Tooltip>
                          ) : isNotEmpty(item[accessorKey]) ? (
                            accessorKey === 'business_type' ? (
                              item[accessorKey] === 'individual' ? (
                                'Individual'
                              ) : (
                                'Non Individual'
                              )
                            ) : accessorKey === 'entity_type' ? (
                              item[accessorKey] === 'advisory' ? (
                                'Advisory'
                              ) : (
                                'Distributary'
                              )
                            ) : (
                              item[accessorKey]
                            )
                          ) : (
                            '-'
                          )}
                        </Td>
                      );
                    })}
                  </Tr>
                ))
            ) : (
              <Tr>
                <Td
                  colSpan={columns.length}
                  className="p-6 text-center text-gray-500"
                >
                  <div className="flex flex-col items-center justify-center py-7">
                    <NoContentIcon className="w-16 h-16 text-gray-400" />
                    <h3 className="text-sm font-bold text-gray-700 mt-2">
                      No Data Found
                    </h3>
                  </div>
                </Td>
              </Tr>
            )}
          </Tbody>
        </Table>
      </div>

      {data.length > 10 && (
        <TablePagination
          component="div"
          count={data.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(parseInt(event.target.value, 10));
            setPage(0);
          }}
          className="mt-2 text-gray-700"
        />
      )}
    </div>
  );
};
