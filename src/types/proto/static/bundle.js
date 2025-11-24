/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "protobufjs/minimal";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const MsgReq = $root.MsgReq = (() => {

    /**
     * Properties of a MsgReq.
     * @exports IMsgReq
     * @interface IMsgReq
     * @property {number|Long|null} [userId] MsgReq userId
     * @property {number|null} [cmd] MsgReq cmd
     * @property {Uint8Array|null} [reqBytes] MsgReq reqBytes
     * @property {number|null} [clientTransId] MsgReq clientTransId
     */

    /**
     * Constructs a new MsgReq.
     * @exports MsgReq
     * @classdesc Represents a MsgReq.
     * @implements IMsgReq
     * @constructor
     * @param {IMsgReq=} [properties] Properties to set
     */
    function MsgReq(properties) {
        if (properties)
            for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * MsgReq userId.
     * @member {number|Long} userId
     * @memberof MsgReq
     * @instance
     */
    MsgReq.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * MsgReq cmd.
     * @member {number} cmd
     * @memberof MsgReq
     * @instance
     */
    MsgReq.prototype.cmd = 0;

    /**
     * MsgReq reqBytes.
     * @member {Uint8Array} reqBytes
     * @memberof MsgReq
     * @instance
     */
    MsgReq.prototype.reqBytes = $util.newBuffer([]);

    /**
     * MsgReq clientTransId.
     * @member {number} clientTransId
     * @memberof MsgReq
     * @instance
     */
    MsgReq.prototype.clientTransId = 0;

    /**
     * Creates a new MsgReq instance using the specified properties.
     * @function create
     * @memberof MsgReq
     * @static
     * @param {IMsgReq=} [properties] Properties to set
     * @returns {MsgReq} MsgReq instance
     */
    MsgReq.create = function create(properties) {
        return new MsgReq(properties);
    };

    /**
     * Encodes the specified MsgReq message. Does not implicitly {@link MsgReq.verify|verify} messages.
     * @function encode
     * @memberof MsgReq
     * @static
     * @param {IMsgReq} message MsgReq message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    MsgReq.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.userId);
        if (message.cmd != null && Object.hasOwnProperty.call(message, "cmd"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.cmd);
        if (message.reqBytes != null && Object.hasOwnProperty.call(message, "reqBytes"))
            writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.reqBytes);
        if (message.clientTransId != null && Object.hasOwnProperty.call(message, "clientTransId"))
            writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.clientTransId);
        return writer;
    };

    /**
     * Encodes the specified MsgReq message, length delimited. Does not implicitly {@link MsgReq.verify|verify} messages.
     * @function encodeDelimited
     * @memberof MsgReq
     * @static
     * @param {IMsgReq} message MsgReq message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    MsgReq.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a MsgReq message from the specified reader or buffer.
     * @function decode
     * @memberof MsgReq
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {MsgReq} MsgReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    MsgReq.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        let end = length === undefined ? reader.len : reader.pos + length, message = new $root.MsgReq();
        while (reader.pos < end) {
            let tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.userId = reader.uint64();
                    break;
                }
            case 2: {
                    message.cmd = reader.uint32();
                    break;
                }
            case 3: {
                    message.reqBytes = reader.bytes();
                    break;
                }
            case 4: {
                    message.clientTransId = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a MsgReq message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof MsgReq
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {MsgReq} MsgReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    MsgReq.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a MsgReq message.
     * @function verify
     * @memberof MsgReq
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    MsgReq.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.userId != null && message.hasOwnProperty("userId"))
            if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                return "userId: integer|Long expected";
        if (message.cmd != null && message.hasOwnProperty("cmd"))
            if (!$util.isInteger(message.cmd))
                return "cmd: integer expected";
        if (message.reqBytes != null && message.hasOwnProperty("reqBytes"))
            if (!(message.reqBytes && typeof message.reqBytes.length === "number" || $util.isString(message.reqBytes)))
                return "reqBytes: buffer expected";
        if (message.clientTransId != null && message.hasOwnProperty("clientTransId"))
            if (!$util.isInteger(message.clientTransId))
                return "clientTransId: integer expected";
        return null;
    };

    /**
     * Creates a MsgReq message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof MsgReq
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {MsgReq} MsgReq
     */
    MsgReq.fromObject = function fromObject(object) {
        if (object instanceof $root.MsgReq)
            return object;
        let message = new $root.MsgReq();
        if (object.userId != null)
            if ($util.Long)
                (message.userId = $util.Long.fromValue(object.userId)).unsigned = true;
            else if (typeof object.userId === "string")
                message.userId = parseInt(object.userId, 10);
            else if (typeof object.userId === "number")
                message.userId = object.userId;
            else if (typeof object.userId === "object")
                message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
        if (object.cmd != null)
            message.cmd = object.cmd >>> 0;
        if (object.reqBytes != null)
            if (typeof object.reqBytes === "string")
                $util.base64.decode(object.reqBytes, message.reqBytes = $util.newBuffer($util.base64.length(object.reqBytes)), 0);
            else if (object.reqBytes.length >= 0)
                message.reqBytes = object.reqBytes;
        if (object.clientTransId != null)
            message.clientTransId = object.clientTransId >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a MsgReq message. Also converts values to other types if specified.
     * @function toObject
     * @memberof MsgReq
     * @static
     * @param {MsgReq} message MsgReq
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    MsgReq.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        let object = {};
        if (options.defaults) {
            if ($util.Long) {
                let long = new $util.Long(0, 0, true);
                object.userId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.userId = options.longs === String ? "0" : 0;
            object.cmd = 0;
            if (options.bytes === String)
                object.reqBytes = "";
            else {
                object.reqBytes = [];
                if (options.bytes !== Array)
                    object.reqBytes = $util.newBuffer(object.reqBytes);
            }
            object.clientTransId = 0;
        }
        if (message.userId != null && message.hasOwnProperty("userId"))
            if (typeof message.userId === "number")
                object.userId = options.longs === String ? String(message.userId) : message.userId;
            else
                object.userId = options.longs === String ? $util.Long.prototype.toString.call(message.userId) : options.longs === Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
        if (message.cmd != null && message.hasOwnProperty("cmd"))
            object.cmd = message.cmd;
        if (message.reqBytes != null && message.hasOwnProperty("reqBytes"))
            object.reqBytes = options.bytes === String ? $util.base64.encode(message.reqBytes, 0, message.reqBytes.length) : options.bytes === Array ? Array.prototype.slice.call(message.reqBytes) : message.reqBytes;
        if (message.clientTransId != null && message.hasOwnProperty("clientTransId"))
            object.clientTransId = message.clientTransId;
        return object;
    };

    /**
     * Converts this MsgReq to JSON.
     * @function toJSON
     * @memberof MsgReq
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    MsgReq.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for MsgReq
     * @function getTypeUrl
     * @memberof MsgReq
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    MsgReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/MsgReq";
    };

    return MsgReq;
})();

export const MsgRsp = $root.MsgRsp = (() => {

    /**
     * Properties of a MsgRsp.
     * @exports IMsgRsp
     * @interface IMsgRsp
     * @property {number|null} [ret] MsgRsp ret
     * @property {number|null} [cmd] MsgRsp cmd
     * @property {Uint8Array|null} [rspBytes] MsgRsp rspBytes
     */

    /**
     * Constructs a new MsgRsp.
     * @exports MsgRsp
     * @classdesc Represents a MsgRsp.
     * @implements IMsgRsp
     * @constructor
     * @param {IMsgRsp=} [properties] Properties to set
     */
    function MsgRsp(properties) {
        if (properties)
            for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * MsgRsp ret.
     * @member {number} ret
     * @memberof MsgRsp
     * @instance
     */
    MsgRsp.prototype.ret = 0;

    /**
     * MsgRsp cmd.
     * @member {number} cmd
     * @memberof MsgRsp
     * @instance
     */
    MsgRsp.prototype.cmd = 0;

    /**
     * MsgRsp rspBytes.
     * @member {Uint8Array} rspBytes
     * @memberof MsgRsp
     * @instance
     */
    MsgRsp.prototype.rspBytes = $util.newBuffer([]);

    /**
     * Creates a new MsgRsp instance using the specified properties.
     * @function create
     * @memberof MsgRsp
     * @static
     * @param {IMsgRsp=} [properties] Properties to set
     * @returns {MsgRsp} MsgRsp instance
     */
    MsgRsp.create = function create(properties) {
        return new MsgRsp(properties);
    };

    /**
     * Encodes the specified MsgRsp message. Does not implicitly {@link MsgRsp.verify|verify} messages.
     * @function encode
     * @memberof MsgRsp
     * @static
     * @param {IMsgRsp} message MsgRsp message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    MsgRsp.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.ret != null && Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.ret);
        if (message.cmd != null && Object.hasOwnProperty.call(message, "cmd"))
            writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.cmd);
        if (message.rspBytes != null && Object.hasOwnProperty.call(message, "rspBytes"))
            writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.rspBytes);
        return writer;
    };

    /**
     * Encodes the specified MsgRsp message, length delimited. Does not implicitly {@link MsgRsp.verify|verify} messages.
     * @function encodeDelimited
     * @memberof MsgRsp
     * @static
     * @param {IMsgRsp} message MsgRsp message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    MsgRsp.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a MsgRsp message from the specified reader or buffer.
     * @function decode
     * @memberof MsgRsp
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {MsgRsp} MsgRsp
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    MsgRsp.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        let end = length === undefined ? reader.len : reader.pos + length, message = new $root.MsgRsp();
        while (reader.pos < end) {
            let tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.ret = reader.uint32();
                    break;
                }
            case 2: {
                    message.cmd = reader.uint32();
                    break;
                }
            case 3: {
                    message.rspBytes = reader.bytes();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a MsgRsp message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof MsgRsp
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {MsgRsp} MsgRsp
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    MsgRsp.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a MsgRsp message.
     * @function verify
     * @memberof MsgRsp
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    MsgRsp.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.ret != null && message.hasOwnProperty("ret"))
            if (!$util.isInteger(message.ret))
                return "ret: integer expected";
        if (message.cmd != null && message.hasOwnProperty("cmd"))
            if (!$util.isInteger(message.cmd))
                return "cmd: integer expected";
        if (message.rspBytes != null && message.hasOwnProperty("rspBytes"))
            if (!(message.rspBytes && typeof message.rspBytes.length === "number" || $util.isString(message.rspBytes)))
                return "rspBytes: buffer expected";
        return null;
    };

    /**
     * Creates a MsgRsp message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof MsgRsp
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {MsgRsp} MsgRsp
     */
    MsgRsp.fromObject = function fromObject(object) {
        if (object instanceof $root.MsgRsp)
            return object;
        let message = new $root.MsgRsp();
        if (object.ret != null)
            message.ret = object.ret >>> 0;
        if (object.cmd != null)
            message.cmd = object.cmd >>> 0;
        if (object.rspBytes != null)
            if (typeof object.rspBytes === "string")
                $util.base64.decode(object.rspBytes, message.rspBytes = $util.newBuffer($util.base64.length(object.rspBytes)), 0);
            else if (object.rspBytes.length >= 0)
                message.rspBytes = object.rspBytes;
        return message;
    };

    /**
     * Creates a plain object from a MsgRsp message. Also converts values to other types if specified.
     * @function toObject
     * @memberof MsgRsp
     * @static
     * @param {MsgRsp} message MsgRsp
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    MsgRsp.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        let object = {};
        if (options.defaults) {
            object.ret = 0;
            object.cmd = 0;
            if (options.bytes === String)
                object.rspBytes = "";
            else {
                object.rspBytes = [];
                if (options.bytes !== Array)
                    object.rspBytes = $util.newBuffer(object.rspBytes);
            }
        }
        if (message.ret != null && message.hasOwnProperty("ret"))
            object.ret = message.ret;
        if (message.cmd != null && message.hasOwnProperty("cmd"))
            object.cmd = message.cmd;
        if (message.rspBytes != null && message.hasOwnProperty("rspBytes"))
            object.rspBytes = options.bytes === String ? $util.base64.encode(message.rspBytes, 0, message.rspBytes.length) : options.bytes === Array ? Array.prototype.slice.call(message.rspBytes) : message.rspBytes;
        return object;
    };

    /**
     * Converts this MsgRsp to JSON.
     * @function toJSON
     * @memberof MsgRsp
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    MsgRsp.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for MsgRsp
     * @function getTypeUrl
     * @memberof MsgRsp
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    MsgRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/MsgRsp";
    };

    return MsgRsp;
})();

export const UserDBInfo = $root.UserDBInfo = (() => {

    /**
     * Properties of a UserDBInfo.
     * @exports IUserDBInfo
     * @interface IUserDBInfo
     * @property {number|Long|null} [userId] UserDBInfo userId
     * @property {IUserBaseInfo|null} [baseInfo] UserDBInfo baseInfo
     */

    /**
     * Constructs a new UserDBInfo.
     * @exports UserDBInfo
     * @classdesc Represents a UserDBInfo.
     * @implements IUserDBInfo
     * @constructor
     * @param {IUserDBInfo=} [properties] Properties to set
     */
    function UserDBInfo(properties) {
        if (properties)
            for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserDBInfo userId.
     * @member {number|Long} userId
     * @memberof UserDBInfo
     * @instance
     */
    UserDBInfo.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * UserDBInfo baseInfo.
     * @member {IUserBaseInfo|null|undefined} baseInfo
     * @memberof UserDBInfo
     * @instance
     */
    UserDBInfo.prototype.baseInfo = null;

    /**
     * Creates a new UserDBInfo instance using the specified properties.
     * @function create
     * @memberof UserDBInfo
     * @static
     * @param {IUserDBInfo=} [properties] Properties to set
     * @returns {UserDBInfo} UserDBInfo instance
     */
    UserDBInfo.create = function create(properties) {
        return new UserDBInfo(properties);
    };

    /**
     * Encodes the specified UserDBInfo message. Does not implicitly {@link UserDBInfo.verify|verify} messages.
     * @function encode
     * @memberof UserDBInfo
     * @static
     * @param {IUserDBInfo} message UserDBInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserDBInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.userId);
        if (message.baseInfo != null && Object.hasOwnProperty.call(message, "baseInfo"))
            $root.UserBaseInfo.encode(message.baseInfo, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
        return writer;
    };

    /**
     * Encodes the specified UserDBInfo message, length delimited. Does not implicitly {@link UserDBInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserDBInfo
     * @static
     * @param {IUserDBInfo} message UserDBInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserDBInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserDBInfo message from the specified reader or buffer.
     * @function decode
     * @memberof UserDBInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserDBInfo} UserDBInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserDBInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        let end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserDBInfo();
        while (reader.pos < end) {
            let tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.userId = reader.uint64();
                    break;
                }
            case 2: {
                    message.baseInfo = $root.UserBaseInfo.decode(reader, reader.uint32());
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserDBInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserDBInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserDBInfo} UserDBInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserDBInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserDBInfo message.
     * @function verify
     * @memberof UserDBInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserDBInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.userId != null && message.hasOwnProperty("userId"))
            if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                return "userId: integer|Long expected";
        if (message.baseInfo != null && message.hasOwnProperty("baseInfo")) {
            let error = $root.UserBaseInfo.verify(message.baseInfo);
            if (error)
                return "baseInfo." + error;
        }
        return null;
    };

    /**
     * Creates a UserDBInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserDBInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserDBInfo} UserDBInfo
     */
    UserDBInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.UserDBInfo)
            return object;
        let message = new $root.UserDBInfo();
        if (object.userId != null)
            if ($util.Long)
                (message.userId = $util.Long.fromValue(object.userId)).unsigned = true;
            else if (typeof object.userId === "string")
                message.userId = parseInt(object.userId, 10);
            else if (typeof object.userId === "number")
                message.userId = object.userId;
            else if (typeof object.userId === "object")
                message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
        if (object.baseInfo != null) {
            if (typeof object.baseInfo !== "object")
                throw TypeError(".UserDBInfo.baseInfo: object expected");
            message.baseInfo = $root.UserBaseInfo.fromObject(object.baseInfo);
        }
        return message;
    };

    /**
     * Creates a plain object from a UserDBInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserDBInfo
     * @static
     * @param {UserDBInfo} message UserDBInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserDBInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        let object = {};
        if (options.defaults) {
            if ($util.Long) {
                let long = new $util.Long(0, 0, true);
                object.userId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.userId = options.longs === String ? "0" : 0;
            object.baseInfo = null;
        }
        if (message.userId != null && message.hasOwnProperty("userId"))
            if (typeof message.userId === "number")
                object.userId = options.longs === String ? String(message.userId) : message.userId;
            else
                object.userId = options.longs === String ? $util.Long.prototype.toString.call(message.userId) : options.longs === Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
        if (message.baseInfo != null && message.hasOwnProperty("baseInfo"))
            object.baseInfo = $root.UserBaseInfo.toObject(message.baseInfo, options);
        return object;
    };

    /**
     * Converts this UserDBInfo to JSON.
     * @function toJSON
     * @memberof UserDBInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserDBInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserDBInfo
     * @function getTypeUrl
     * @memberof UserDBInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserDBInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserDBInfo";
    };

    return UserDBInfo;
})();

export const UserBaseInfo = $root.UserBaseInfo = (() => {

    /**
     * Properties of a UserBaseInfo.
     * @exports IUserBaseInfo
     * @interface IUserBaseInfo
     * @property {string|null} [username] UserBaseInfo username
     * @property {string|null} [email] UserBaseInfo email
     * @property {number|null} [role] UserBaseInfo role
     * @property {string|null} [avatarUrl] UserBaseInfo avatarUrl
     */

    /**
     * Constructs a new UserBaseInfo.
     * @exports UserBaseInfo
     * @classdesc Represents a UserBaseInfo.
     * @implements IUserBaseInfo
     * @constructor
     * @param {IUserBaseInfo=} [properties] Properties to set
     */
    function UserBaseInfo(properties) {
        if (properties)
            for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * UserBaseInfo username.
     * @member {string} username
     * @memberof UserBaseInfo
     * @instance
     */
    UserBaseInfo.prototype.username = "";

    /**
     * UserBaseInfo email.
     * @member {string} email
     * @memberof UserBaseInfo
     * @instance
     */
    UserBaseInfo.prototype.email = "";

    /**
     * UserBaseInfo role.
     * @member {number} role
     * @memberof UserBaseInfo
     * @instance
     */
    UserBaseInfo.prototype.role = 0;

    /**
     * UserBaseInfo avatarUrl.
     * @member {string} avatarUrl
     * @memberof UserBaseInfo
     * @instance
     */
    UserBaseInfo.prototype.avatarUrl = "";

    /**
     * Creates a new UserBaseInfo instance using the specified properties.
     * @function create
     * @memberof UserBaseInfo
     * @static
     * @param {IUserBaseInfo=} [properties] Properties to set
     * @returns {UserBaseInfo} UserBaseInfo instance
     */
    UserBaseInfo.create = function create(properties) {
        return new UserBaseInfo(properties);
    };

    /**
     * Encodes the specified UserBaseInfo message. Does not implicitly {@link UserBaseInfo.verify|verify} messages.
     * @function encode
     * @memberof UserBaseInfo
     * @static
     * @param {IUserBaseInfo} message UserBaseInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserBaseInfo.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.username != null && Object.hasOwnProperty.call(message, "username"))
            writer.uint32(/* id 1, wireType 2 =*/10).string(message.username);
        if (message.email != null && Object.hasOwnProperty.call(message, "email"))
            writer.uint32(/* id 2, wireType 2 =*/18).string(message.email);
        if (message.role != null && Object.hasOwnProperty.call(message, "role"))
            writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.role);
        if (message.avatarUrl != null && Object.hasOwnProperty.call(message, "avatarUrl"))
            writer.uint32(/* id 4, wireType 2 =*/34).string(message.avatarUrl);
        return writer;
    };

    /**
     * Encodes the specified UserBaseInfo message, length delimited. Does not implicitly {@link UserBaseInfo.verify|verify} messages.
     * @function encodeDelimited
     * @memberof UserBaseInfo
     * @static
     * @param {IUserBaseInfo} message UserBaseInfo message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    UserBaseInfo.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a UserBaseInfo message from the specified reader or buffer.
     * @function decode
     * @memberof UserBaseInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {UserBaseInfo} UserBaseInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserBaseInfo.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        let end = length === undefined ? reader.len : reader.pos + length, message = new $root.UserBaseInfo();
        while (reader.pos < end) {
            let tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.username = reader.string();
                    break;
                }
            case 2: {
                    message.email = reader.string();
                    break;
                }
            case 3: {
                    message.role = reader.uint32();
                    break;
                }
            case 4: {
                    message.avatarUrl = reader.string();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a UserBaseInfo message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof UserBaseInfo
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {UserBaseInfo} UserBaseInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    UserBaseInfo.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a UserBaseInfo message.
     * @function verify
     * @memberof UserBaseInfo
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    UserBaseInfo.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.username != null && message.hasOwnProperty("username"))
            if (!$util.isString(message.username))
                return "username: string expected";
        if (message.email != null && message.hasOwnProperty("email"))
            if (!$util.isString(message.email))
                return "email: string expected";
        if (message.role != null && message.hasOwnProperty("role"))
            if (!$util.isInteger(message.role))
                return "role: integer expected";
        if (message.avatarUrl != null && message.hasOwnProperty("avatarUrl"))
            if (!$util.isString(message.avatarUrl))
                return "avatarUrl: string expected";
        return null;
    };

    /**
     * Creates a UserBaseInfo message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof UserBaseInfo
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {UserBaseInfo} UserBaseInfo
     */
    UserBaseInfo.fromObject = function fromObject(object) {
        if (object instanceof $root.UserBaseInfo)
            return object;
        let message = new $root.UserBaseInfo();
        if (object.username != null)
            message.username = String(object.username);
        if (object.email != null)
            message.email = String(object.email);
        if (object.role != null)
            message.role = object.role >>> 0;
        if (object.avatarUrl != null)
            message.avatarUrl = String(object.avatarUrl);
        return message;
    };

    /**
     * Creates a plain object from a UserBaseInfo message. Also converts values to other types if specified.
     * @function toObject
     * @memberof UserBaseInfo
     * @static
     * @param {UserBaseInfo} message UserBaseInfo
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    UserBaseInfo.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        let object = {};
        if (options.defaults) {
            object.username = "";
            object.email = "";
            object.role = 0;
            object.avatarUrl = "";
        }
        if (message.username != null && message.hasOwnProperty("username"))
            object.username = message.username;
        if (message.email != null && message.hasOwnProperty("email"))
            object.email = message.email;
        if (message.role != null && message.hasOwnProperty("role"))
            object.role = message.role;
        if (message.avatarUrl != null && message.hasOwnProperty("avatarUrl"))
            object.avatarUrl = message.avatarUrl;
        return object;
    };

    /**
     * Converts this UserBaseInfo to JSON.
     * @function toJSON
     * @memberof UserBaseInfo
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    UserBaseInfo.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for UserBaseInfo
     * @function getTypeUrl
     * @memberof UserBaseInfo
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    UserBaseInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/UserBaseInfo";
    };

    return UserBaseInfo;
})();

export const LoginReq = $root.LoginReq = (() => {

    /**
     * Properties of a LoginReq.
     * @exports ILoginReq
     * @interface ILoginReq
     * @property {number|Long|null} [userId] LoginReq userId
     */

    /**
     * Constructs a new LoginReq.
     * @exports LoginReq
     * @classdesc Represents a LoginReq.
     * @implements ILoginReq
     * @constructor
     * @param {ILoginReq=} [properties] Properties to set
     */
    function LoginReq(properties) {
        if (properties)
            for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * LoginReq userId.
     * @member {number|Long} userId
     * @memberof LoginReq
     * @instance
     */
    LoginReq.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

    /**
     * Creates a new LoginReq instance using the specified properties.
     * @function create
     * @memberof LoginReq
     * @static
     * @param {ILoginReq=} [properties] Properties to set
     * @returns {LoginReq} LoginReq instance
     */
    LoginReq.create = function create(properties) {
        return new LoginReq(properties);
    };

    /**
     * Encodes the specified LoginReq message. Does not implicitly {@link LoginReq.verify|verify} messages.
     * @function encode
     * @memberof LoginReq
     * @static
     * @param {ILoginReq} message LoginReq message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    LoginReq.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.userId);
        return writer;
    };

    /**
     * Encodes the specified LoginReq message, length delimited. Does not implicitly {@link LoginReq.verify|verify} messages.
     * @function encodeDelimited
     * @memberof LoginReq
     * @static
     * @param {ILoginReq} message LoginReq message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    LoginReq.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a LoginReq message from the specified reader or buffer.
     * @function decode
     * @memberof LoginReq
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {LoginReq} LoginReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    LoginReq.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        let end = length === undefined ? reader.len : reader.pos + length, message = new $root.LoginReq();
        while (reader.pos < end) {
            let tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.userId = reader.uint64();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a LoginReq message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof LoginReq
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {LoginReq} LoginReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    LoginReq.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a LoginReq message.
     * @function verify
     * @memberof LoginReq
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    LoginReq.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.userId != null && message.hasOwnProperty("userId"))
            if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                return "userId: integer|Long expected";
        return null;
    };

    /**
     * Creates a LoginReq message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof LoginReq
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {LoginReq} LoginReq
     */
    LoginReq.fromObject = function fromObject(object) {
        if (object instanceof $root.LoginReq)
            return object;
        let message = new $root.LoginReq();
        if (object.userId != null)
            if ($util.Long)
                (message.userId = $util.Long.fromValue(object.userId)).unsigned = true;
            else if (typeof object.userId === "string")
                message.userId = parseInt(object.userId, 10);
            else if (typeof object.userId === "number")
                message.userId = object.userId;
            else if (typeof object.userId === "object")
                message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
        return message;
    };

    /**
     * Creates a plain object from a LoginReq message. Also converts values to other types if specified.
     * @function toObject
     * @memberof LoginReq
     * @static
     * @param {LoginReq} message LoginReq
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    LoginReq.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        let object = {};
        if (options.defaults)
            if ($util.Long) {
                let long = new $util.Long(0, 0, true);
                object.userId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
            } else
                object.userId = options.longs === String ? "0" : 0;
        if (message.userId != null && message.hasOwnProperty("userId"))
            if (typeof message.userId === "number")
                object.userId = options.longs === String ? String(message.userId) : message.userId;
            else
                object.userId = options.longs === String ? $util.Long.prototype.toString.call(message.userId) : options.longs === Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
        return object;
    };

    /**
     * Converts this LoginReq to JSON.
     * @function toJSON
     * @memberof LoginReq
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    LoginReq.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for LoginReq
     * @function getTypeUrl
     * @memberof LoginReq
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    LoginReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/LoginReq";
    };

    /**
     * EnumCMD enum.
     * @name LoginReq.EnumCMD
     * @enum {number}
     * @property {number} NONE=0 NONE value
     * @property {number} CMD=16777217 CMD value
     */
    LoginReq.EnumCMD = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "NONE"] = 0;
        values[valuesById[16777217] = "CMD"] = 16777217;
        return values;
    })();

    return LoginReq;
})();

export const LoginRsp = $root.LoginRsp = (() => {

    /**
     * Properties of a LoginRsp.
     * @exports ILoginRsp
     * @interface ILoginRsp
     * @property {number|null} [ret] LoginRsp ret
     */

    /**
     * Constructs a new LoginRsp.
     * @exports LoginRsp
     * @classdesc Represents a LoginRsp.
     * @implements ILoginRsp
     * @constructor
     * @param {ILoginRsp=} [properties] Properties to set
     */
    function LoginRsp(properties) {
        if (properties)
            for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                if (properties[keys[i]] != null)
                    this[keys[i]] = properties[keys[i]];
    }

    /**
     * LoginRsp ret.
     * @member {number} ret
     * @memberof LoginRsp
     * @instance
     */
    LoginRsp.prototype.ret = 0;

    /**
     * Creates a new LoginRsp instance using the specified properties.
     * @function create
     * @memberof LoginRsp
     * @static
     * @param {ILoginRsp=} [properties] Properties to set
     * @returns {LoginRsp} LoginRsp instance
     */
    LoginRsp.create = function create(properties) {
        return new LoginRsp(properties);
    };

    /**
     * Encodes the specified LoginRsp message. Does not implicitly {@link LoginRsp.verify|verify} messages.
     * @function encode
     * @memberof LoginRsp
     * @static
     * @param {ILoginRsp} message LoginRsp message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    LoginRsp.encode = function encode(message, writer) {
        if (!writer)
            writer = $Writer.create();
        if (message.ret != null && Object.hasOwnProperty.call(message, "ret"))
            writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.ret);
        return writer;
    };

    /**
     * Encodes the specified LoginRsp message, length delimited. Does not implicitly {@link LoginRsp.verify|verify} messages.
     * @function encodeDelimited
     * @memberof LoginRsp
     * @static
     * @param {ILoginRsp} message LoginRsp message or plain object to encode
     * @param {$protobuf.Writer} [writer] Writer to encode to
     * @returns {$protobuf.Writer} Writer
     */
    LoginRsp.encodeDelimited = function encodeDelimited(message, writer) {
        return this.encode(message, writer).ldelim();
    };

    /**
     * Decodes a LoginRsp message from the specified reader or buffer.
     * @function decode
     * @memberof LoginRsp
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @param {number} [length] Message length if known beforehand
     * @returns {LoginRsp} LoginRsp
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    LoginRsp.decode = function decode(reader, length, error) {
        if (!(reader instanceof $Reader))
            reader = $Reader.create(reader);
        let end = length === undefined ? reader.len : reader.pos + length, message = new $root.LoginRsp();
        while (reader.pos < end) {
            let tag = reader.uint32();
            if (tag === error)
                break;
            switch (tag >>> 3) {
            case 1: {
                    message.ret = reader.uint32();
                    break;
                }
            default:
                reader.skipType(tag & 7);
                break;
            }
        }
        return message;
    };

    /**
     * Decodes a LoginRsp message from the specified reader or buffer, length delimited.
     * @function decodeDelimited
     * @memberof LoginRsp
     * @static
     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
     * @returns {LoginRsp} LoginRsp
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    LoginRsp.decodeDelimited = function decodeDelimited(reader) {
        if (!(reader instanceof $Reader))
            reader = new $Reader(reader);
        return this.decode(reader, reader.uint32());
    };

    /**
     * Verifies a LoginRsp message.
     * @function verify
     * @memberof LoginRsp
     * @static
     * @param {Object.<string,*>} message Plain object to verify
     * @returns {string|null} `null` if valid, otherwise the reason why it is not
     */
    LoginRsp.verify = function verify(message) {
        if (typeof message !== "object" || message === null)
            return "object expected";
        if (message.ret != null && message.hasOwnProperty("ret"))
            if (!$util.isInteger(message.ret))
                return "ret: integer expected";
        return null;
    };

    /**
     * Creates a LoginRsp message from a plain object. Also converts values to their respective internal types.
     * @function fromObject
     * @memberof LoginRsp
     * @static
     * @param {Object.<string,*>} object Plain object
     * @returns {LoginRsp} LoginRsp
     */
    LoginRsp.fromObject = function fromObject(object) {
        if (object instanceof $root.LoginRsp)
            return object;
        let message = new $root.LoginRsp();
        if (object.ret != null)
            message.ret = object.ret >>> 0;
        return message;
    };

    /**
     * Creates a plain object from a LoginRsp message. Also converts values to other types if specified.
     * @function toObject
     * @memberof LoginRsp
     * @static
     * @param {LoginRsp} message LoginRsp
     * @param {$protobuf.IConversionOptions} [options] Conversion options
     * @returns {Object.<string,*>} Plain object
     */
    LoginRsp.toObject = function toObject(message, options) {
        if (!options)
            options = {};
        let object = {};
        if (options.defaults)
            object.ret = 0;
        if (message.ret != null && message.hasOwnProperty("ret"))
            object.ret = message.ret;
        return object;
    };

    /**
     * Converts this LoginRsp to JSON.
     * @function toJSON
     * @memberof LoginRsp
     * @instance
     * @returns {Object.<string,*>} JSON object
     */
    LoginRsp.prototype.toJSON = function toJSON() {
        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
    };

    /**
     * Gets the default type url for LoginRsp
     * @function getTypeUrl
     * @memberof LoginRsp
     * @static
     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns {string} The default type url
     */
    LoginRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
        if (typeUrlPrefix === undefined) {
            typeUrlPrefix = "type.googleapis.com";
        }
        return typeUrlPrefix + "/LoginRsp";
    };

    /**
     * EnumCMD enum.
     * @name LoginRsp.EnumCMD
     * @enum {number}
     * @property {number} NONE=0 NONE value
     * @property {number} CMD=16777218 CMD value
     */
    LoginRsp.EnumCMD = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "NONE"] = 0;
        values[valuesById[16777218] = "CMD"] = 16777218;
        return values;
    })();

    return LoginRsp;
})();

export { $root as default };
