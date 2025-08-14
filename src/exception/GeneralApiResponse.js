class GeneralApiResponse {
	constructor({
		code = 200,
		status = "success",
		msg,
		message,
		data = undefined,
	}) {
		this.code = code;
		this.status = status;
		this.msg = msg || message;
		this.data = data;
	}

	toJSON() {
		const body = {
			code: this.code,
			status: this.status,
			msg: this.msg,
		};
		if (this.data !== undefined) body.data = this.data;
		return body;
	}
}

module.exports = GeneralApiResponse;
