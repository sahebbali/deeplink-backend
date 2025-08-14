class GeneralSocketResponse {
	constructor({ status = "success", msg, message, data = undefined }) {
		this.status = status;
		this.msg = msg || message;
		this.data = data;
	}

	toJSON() {
		return {
			status: this.status,
			msg: this.msg,
			data: this.data,
		};
	}
}

module.exports = GeneralSocketResponse;
