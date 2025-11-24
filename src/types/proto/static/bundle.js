/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "protobufjs/minimal";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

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

    return LoginRsp;
})();

export { $root as default };
