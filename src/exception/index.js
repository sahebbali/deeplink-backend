const BadRequestException = require("./badRequestException");
const GeneralApiResponse = require("./GeneralApiResponse");
const NotFoundException = require("./notFoundException");
const UnauthorizedException = require("./unauthorizedException");
const GeneralSocketResponse = require("./GeneralSocketResponse");
const SocketException = require("./SocketException");
const socketHandler = require("./socketHandler");
// Add other exceptions here

module.exports = {
	BadRequestException,
	GeneralSocketResponse,
	UnauthorizedException,
	SocketException,
	socketHandler,
	NotFoundException,
	GeneralApiResponse,
};
