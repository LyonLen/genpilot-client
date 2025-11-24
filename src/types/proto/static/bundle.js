/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.genpilot = (function() {

    /**
     * Namespace genpilot.
     * @exports genpilot
     * @namespace
     */
    var genpilot = {};

    genpilot.UserDBInfo = (function() {

        /**
         * Properties of a UserDBInfo.
         * @memberof genpilot
         * @interface IUserDBInfo
         * @property {number|Long|null} [userId] UserDBInfo userId
         * @property {genpilot.IUserBaseInfo|null} [baseInfo] UserDBInfo baseInfo
         */

        /**
         * Constructs a new UserDBInfo.
         * @memberof genpilot
         * @classdesc Represents a UserDBInfo.
         * @implements IUserDBInfo
         * @constructor
         * @param {genpilot.IUserDBInfo=} [properties] Properties to set
         */
        function UserDBInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserDBInfo userId.
         * @member {number|Long} userId
         * @memberof genpilot.UserDBInfo
         * @instance
         */
        UserDBInfo.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * UserDBInfo baseInfo.
         * @member {genpilot.IUserBaseInfo|null|undefined} baseInfo
         * @memberof genpilot.UserDBInfo
         * @instance
         */
        UserDBInfo.prototype.baseInfo = null;

        /**
         * Creates a new UserDBInfo instance using the specified properties.
         * @function create
         * @memberof genpilot.UserDBInfo
         * @static
         * @param {genpilot.IUserDBInfo=} [properties] Properties to set
         * @returns {genpilot.UserDBInfo} UserDBInfo instance
         */
        UserDBInfo.create = function create(properties) {
            return new UserDBInfo(properties);
        };

        /**
         * Encodes the specified UserDBInfo message. Does not implicitly {@link genpilot.UserDBInfo.verify|verify} messages.
         * @function encode
         * @memberof genpilot.UserDBInfo
         * @static
         * @param {genpilot.IUserDBInfo} message UserDBInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserDBInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.userId);
            if (message.baseInfo != null && Object.hasOwnProperty.call(message, "baseInfo"))
                $root.genpilot.UserBaseInfo.encode(message.baseInfo, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified UserDBInfo message, length delimited. Does not implicitly {@link genpilot.UserDBInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof genpilot.UserDBInfo
         * @static
         * @param {genpilot.IUserDBInfo} message UserDBInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserDBInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserDBInfo message from the specified reader or buffer.
         * @function decode
         * @memberof genpilot.UserDBInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {genpilot.UserDBInfo} UserDBInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserDBInfo.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.UserDBInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.userId = reader.uint64();
                        break;
                    }
                case 2: {
                        message.baseInfo = $root.genpilot.UserBaseInfo.decode(reader, reader.uint32());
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
         * @memberof genpilot.UserDBInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {genpilot.UserDBInfo} UserDBInfo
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
         * @memberof genpilot.UserDBInfo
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
                var error = $root.genpilot.UserBaseInfo.verify(message.baseInfo);
                if (error)
                    return "baseInfo." + error;
            }
            return null;
        };

        /**
         * Creates a UserDBInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof genpilot.UserDBInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {genpilot.UserDBInfo} UserDBInfo
         */
        UserDBInfo.fromObject = function fromObject(object) {
            if (object instanceof $root.genpilot.UserDBInfo)
                return object;
            var message = new $root.genpilot.UserDBInfo();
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
                    throw TypeError(".genpilot.UserDBInfo.baseInfo: object expected");
                message.baseInfo = $root.genpilot.UserBaseInfo.fromObject(object.baseInfo);
            }
            return message;
        };

        /**
         * Creates a plain object from a UserDBInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof genpilot.UserDBInfo
         * @static
         * @param {genpilot.UserDBInfo} message UserDBInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UserDBInfo.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, true);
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
                object.baseInfo = $root.genpilot.UserBaseInfo.toObject(message.baseInfo, options);
            return object;
        };

        /**
         * Converts this UserDBInfo to JSON.
         * @function toJSON
         * @memberof genpilot.UserDBInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UserDBInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UserDBInfo
         * @function getTypeUrl
         * @memberof genpilot.UserDBInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UserDBInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/genpilot.UserDBInfo";
        };

        return UserDBInfo;
    })();

    genpilot.UserBaseInfo = (function() {

        /**
         * Properties of a UserBaseInfo.
         * @memberof genpilot
         * @interface IUserBaseInfo
         * @property {string|null} [username] UserBaseInfo username
         * @property {string|null} [email] UserBaseInfo email
         * @property {number|null} [role] UserBaseInfo role
         * @property {string|null} [avatarUrl] UserBaseInfo avatarUrl
         */

        /**
         * Constructs a new UserBaseInfo.
         * @memberof genpilot
         * @classdesc Represents a UserBaseInfo.
         * @implements IUserBaseInfo
         * @constructor
         * @param {genpilot.IUserBaseInfo=} [properties] Properties to set
         */
        function UserBaseInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserBaseInfo username.
         * @member {string} username
         * @memberof genpilot.UserBaseInfo
         * @instance
         */
        UserBaseInfo.prototype.username = "";

        /**
         * UserBaseInfo email.
         * @member {string} email
         * @memberof genpilot.UserBaseInfo
         * @instance
         */
        UserBaseInfo.prototype.email = "";

        /**
         * UserBaseInfo role.
         * @member {number} role
         * @memberof genpilot.UserBaseInfo
         * @instance
         */
        UserBaseInfo.prototype.role = 0;

        /**
         * UserBaseInfo avatarUrl.
         * @member {string} avatarUrl
         * @memberof genpilot.UserBaseInfo
         * @instance
         */
        UserBaseInfo.prototype.avatarUrl = "";

        /**
         * Creates a new UserBaseInfo instance using the specified properties.
         * @function create
         * @memberof genpilot.UserBaseInfo
         * @static
         * @param {genpilot.IUserBaseInfo=} [properties] Properties to set
         * @returns {genpilot.UserBaseInfo} UserBaseInfo instance
         */
        UserBaseInfo.create = function create(properties) {
            return new UserBaseInfo(properties);
        };

        /**
         * Encodes the specified UserBaseInfo message. Does not implicitly {@link genpilot.UserBaseInfo.verify|verify} messages.
         * @function encode
         * @memberof genpilot.UserBaseInfo
         * @static
         * @param {genpilot.IUserBaseInfo} message UserBaseInfo message or plain object to encode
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
         * Encodes the specified UserBaseInfo message, length delimited. Does not implicitly {@link genpilot.UserBaseInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof genpilot.UserBaseInfo
         * @static
         * @param {genpilot.IUserBaseInfo} message UserBaseInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserBaseInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserBaseInfo message from the specified reader or buffer.
         * @function decode
         * @memberof genpilot.UserBaseInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {genpilot.UserBaseInfo} UserBaseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserBaseInfo.decode = function decode(reader, length, error) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.UserBaseInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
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
         * @memberof genpilot.UserBaseInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {genpilot.UserBaseInfo} UserBaseInfo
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
         * @memberof genpilot.UserBaseInfo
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
         * @memberof genpilot.UserBaseInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {genpilot.UserBaseInfo} UserBaseInfo
         */
        UserBaseInfo.fromObject = function fromObject(object) {
            if (object instanceof $root.genpilot.UserBaseInfo)
                return object;
            var message = new $root.genpilot.UserBaseInfo();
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
         * @memberof genpilot.UserBaseInfo
         * @static
         * @param {genpilot.UserBaseInfo} message UserBaseInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UserBaseInfo.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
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
         * @memberof genpilot.UserBaseInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UserBaseInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UserBaseInfo
         * @function getTypeUrl
         * @memberof genpilot.UserBaseInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UserBaseInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/genpilot.UserBaseInfo";
        };

        return UserBaseInfo;
    })();

    return genpilot;
})();

module.exports = $root;
