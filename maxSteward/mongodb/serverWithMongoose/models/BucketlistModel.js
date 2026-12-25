const mongoose = require("mongoose");

const listSchema = new mongoose.Schema({
  goal: {
    type: String, // has to be String
    required: true, // is required
    maxlength: 100, // maximum length is 100
  },
});

const BucketlistModel = mongoose.model("Goal", listSchema);

module.exports = BucketlistModel;
