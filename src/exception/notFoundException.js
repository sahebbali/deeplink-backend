class NotFoundException extends Error {
	constructor(message = "Not Found") {
		super(message);
		this.code = 404;
		this.msg = message;
		this.status = "failed";
	}
}

module.exports = NotFoundException;
