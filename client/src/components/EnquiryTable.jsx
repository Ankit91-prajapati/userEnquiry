import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";

import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
export function EnquiryTable({ enquiryList, setFormData, getAllEnquiry }) {
  let handleDelete = (deleteId) => {
    axios
      .delete(`http://localhost:8000/api/web/enquiry/delete/${deleteId}`)
      .then((res) => {
        toast.success("Enquiry deleted successfully");
        getAllEnquiry(); // ✅ Fetch after success
      })
      .catch((err) => {
        toast.error("Failed to delete enquiry");
        console.error(err);
      });
  };

  let handleEdit = (edited) => {
    axios
      .get(`http://localhost:8000/api/web/enquiry/single/${edited}`)
      .then((res) => {
        let data = res.data;
        setFormData(data.enquiry);
      });
  };

  return (
    <div className=" bg-slate-300 ">
      <ToastContainer />
      <h2 className="font-bold text-xl">Enquiry List</h2>
      <Table className="w-full ">
        <TableHead>
          <TableRow>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Email</TableHeadCell>
            <TableHeadCell>Phone</TableHeadCell>
            <TableHeadCell>Message</TableHeadCell>
            <TableHeadCell>Edit</TableHeadCell>
            <TableHeadCell>Delete</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y h-60">
          {enquiryList.length > 0 &&
            enquiryList.map((item, index) => {
              return (
                <TableRow key={index} className="divide-x">
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.message}</TableCell>
                  <TableCell>
                    <button
                      onClick={() => handleEdit(item._id)}
                      className="px-2 py-1 bg-blue-500 text-white rounded"
                    >
                      Edit
                    </button>
                  </TableCell>
                  <TableCell>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="px-2 py-1 bg-red-500 text-white rounded"
                    >
                      Delete
                    </button>
                  </TableCell>
                </TableRow>
              );
            })}
        </TableBody>
      </Table>
    </div>
  );
}
