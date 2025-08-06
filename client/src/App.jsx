import React from "react";
import { Button, Label, Textarea, TextInput } from "flowbite-react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { EnquiryTable } from "./components/EnquiryTable";
import { useEffect, useState } from "react";
const App = () => {
  let [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  let getValue = (e) => {
    let inputName = e.target.name; //name ,email ,phone , message
    let inputValue = e.target.value;
    let oldData = { ...formData };
    oldData[inputName] = inputValue;
    setFormData(oldData);
  };

  let saveEnquiry = (e) => {
    // e.preventDefault()
    // let formData =
    //   {
    //     name:e.target.name.value,
    //      email:e.target.email.value,
    //       phone:e.target.phone.value,
    //        message:e.target.message.value,
    //   }

    if (formData._id) {
      axios
        .put(
          `http://localhost:8000/api/web/enquiry/update/${formData._id}`,
          formData
        )
        .then((res) => console.log(res.data));
      toast.success("Enquiry saved successfully");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        _id: "",
      });
      getAllEnquiry();
    } else {
      axios
        .post("http://localhost:8000/api/web/enquiry/insert", formData)
        .then((res) => console.log(res.data));
      toast.success("Enquiry saved successfully");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        _id: "",
      });
    }
  };

  let [enquiryList, setEnquiryList] = useState([]);
  let getAllEnquiry = () => {
    axios
      .get("http://localhost:8000/api/web/enquiry/view")
      .then((res) => {
        return res.data;
      })
      .then((finalData) => {
        if (finalData.status) {
          setEnquiryList(finalData.enquiryList);
        }
      });
  };

  useEffect(() => {
    getAllEnquiry();
  }, []);

  return (
    <div className="grid grid-cols-[30%_auto] gap-6">
      <div className="bg-blue-100 p-4">
        <ToastContainer />
        <h2 className="text-[20px] font-bold">Enquiry Form</h2>

        <form
          className="flex max-w-md flex-col gap-4  "
          action=""
          onSubmit={saveEnquiry}
        >
          <div className="py-3 ">
            <Label htmlFor="name">Your Name</Label>
            <TextInput
              type="text"
              value={formData.name}
              onChange={getValue}
              name="name"
              placeholder="Enter your name"
            />
          </div>
          <div className="py-3">
            <Label htmlFor="email">Your Email</Label>
            <TextInput
              type="email"
              value={formData.email}
              onChange={getValue}
              name="email"
              placeholder="Enter your email"
            />
          </div>
          <div className="py-3">
            <Label htmlFor="phone">Your Phone</Label>
            <TextInput
              type="number"
              value={formData.phone}
              onChange={getValue}
              name="phone"
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="py-3">
            <Label htmlFor="email1">Message</Label>
            <Textarea
              type="text"
              value={formData.message}
              onChange={getValue}
              name="message"
              placeholder="Enter your message"
              rows={4}
              className="border border-blue-300"
            />
          </div>

          <Button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white w-14 h-6"
          >
            {formData._id ? "Update" : "Save"}
          </Button>
        </form>
      </div>

      <div className="h-full">
        <EnquiryTable
          enquiryList={enquiryList}
          setFormData={setFormData}
          getAllEnquiry={getAllEnquiry}
        />
      </div>
    </div>
  );
};

export default App;
