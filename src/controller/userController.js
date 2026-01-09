const userModel = require("../model/userModel");

exports.addUser = async (request, response) => {
  try {
    const body = request.body;
    const userData = {
      name: body.name,
      email: body.email,
      age: body.age,
    };
    const dbRes = await userModel.create(userData);
    if (dbRes) {
      return response.status(201).json({
        status: "success",
        message: "add user successfully",
        data: dbRes,
      });
    }
  } catch (error) {
    console.log(error)
    return response.status(400).json({
      status: "failed",
      message: "failed to add user",
      error: error,
    });
  }
};

exports.getUser = async (request, response) => {
  try {
    const dbRes = await userModel.find({});
    if (dbRes) {
      return response.status(200).json({
        status: "success",
        message: "get user successfully",
        data: dbRes,
      });
    }
  } catch (error) {
    return response.status(400).json({
      status: "failed",
      message: "failed to get user",
      error: error,
    });
  }
};

exports.updateUser = async (request, response) => {
  try {
    const id = request.params._id;
    const body = request.body;
    const userData = {
      name: body.name,
      email: body.email,
      age: body.age,
    };
    const dbRes = await userModel.findByIdAndUpdate({ _id: id }, userData);
    if (dbRes) {
      return response.status(200).json({
        status: "success",
        message: "update user successfully",
        data: dbRes,
      });
    }
  } catch (error) {
    return response.status(400).json({
      status: "failed",
      message: "failed to update user",
      error: error,
    });
  }
};

exports.deleteUser = async (request, response) => {
  try {
    const id = request.params._id;
    const dbRes = await userModel.findByIdAndDelete({ _id: id });
    if (dbRes) {
      return response.status(200).json({
        status: "success",
        message: "delete user successfully",
        data: dbRes,
      });
    }
  } catch (error) {
    return response.status(400).json({
      status: "failed",
      message: "failed to delete user",
      error: error,
    });
  }
};
