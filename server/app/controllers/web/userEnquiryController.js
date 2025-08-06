const enquiryModel = require("../../models/userEnquiry.model");

const userList = async (req, res) => {
  const enquiry = await enquiryModel.find();
  res.send({ status: 1, enquiryList: enquiry });
};

const userInsert = async (req, res) => {
  const { name, email, phone, message } = req.body;

  const enquiryData = new enquiryModel({ name, email, phone, message });

  await enquiryData
    .save()
    .then(() => {
      res.send({ status: 1, message: "Data saved in database" });
    })
    .catch((err) => {
      res
        .status(500)
        .send({
          status: 0,
          message: "Error inserting data",
          error: err.message,
        });
    });
};

const userUpdate = async (req, res) => {
  const enquiryId = req.params.id;
  const { name, email, phone, message } = req.body;

  const updatedData = await enquiryModel.updateOne(
    { _id: enquiryId },
    { name, email, phone, message }
  );

  res.send({
    status: 1,
    message: "Data updated successfully",
    result: updatedData,
  });
};

const userDelete = async (req, res) => {
  const enquiryId = req.params.id;

  const dataDeleted = await enquiryModel.deleteOne({ _id: enquiryId });

  res.send({
    status: 1,
    message: "Data deleted successfully",
    result: dataDeleted,
  });
};

const enquirySingleRow = async (req, res) => {
  const enId = req.params.id;

  const enquiry = await enquiryModel.findOne({ _id: enId });

  res.send({ status: 1, enquiry });
};

module.exports = {
  userList,
  userInsert,
  userDelete,
  userUpdate,
  enquirySingleRow,
};
