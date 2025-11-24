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

    genpilot.common = (function() {

        /**
         * Namespace common.
         * @memberof genpilot
         * @namespace
         */
        var common = {};

        common.User = (function() {

            /**
             * Properties of a User.
             * @memberof genpilot.common
             * @interface IUser
             * @property {string|null} [id] User id
             * @property {string|null} [username] User username
             * @property {string|null} [email] User email
             * @property {string|null} [avatar] User avatar
             * @property {string|null} [role] User role
             * @property {genpilot.common.User.IPreferences|null} [preferences] User preferences
             */

            /**
             * Constructs a new User.
             * @memberof genpilot.common
             * @classdesc Represents a User.
             * @implements IUser
             * @constructor
             * @param {genpilot.common.IUser=} [properties] Properties to set
             */
            function User(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * User id.
             * @member {string} id
             * @memberof genpilot.common.User
             * @instance
             */
            User.prototype.id = "";

            /**
             * User username.
             * @member {string} username
             * @memberof genpilot.common.User
             * @instance
             */
            User.prototype.username = "";

            /**
             * User email.
             * @member {string} email
             * @memberof genpilot.common.User
             * @instance
             */
            User.prototype.email = "";

            /**
             * User avatar.
             * @member {string|null|undefined} avatar
             * @memberof genpilot.common.User
             * @instance
             */
            User.prototype.avatar = null;

            /**
             * User role.
             * @member {string} role
             * @memberof genpilot.common.User
             * @instance
             */
            User.prototype.role = "";

            /**
             * User preferences.
             * @member {genpilot.common.User.IPreferences|null|undefined} preferences
             * @memberof genpilot.common.User
             * @instance
             */
            User.prototype.preferences = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            /**
             * User _avatar.
             * @member {"avatar"|undefined} _avatar
             * @memberof genpilot.common.User
             * @instance
             */
            Object.defineProperty(User.prototype, "_avatar", {
                get: $util.oneOfGetter($oneOfFields = ["avatar"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * User _preferences.
             * @member {"preferences"|undefined} _preferences
             * @memberof genpilot.common.User
             * @instance
             */
            Object.defineProperty(User.prototype, "_preferences", {
                get: $util.oneOfGetter($oneOfFields = ["preferences"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new User instance using the specified properties.
             * @function create
             * @memberof genpilot.common.User
             * @static
             * @param {genpilot.common.IUser=} [properties] Properties to set
             * @returns {genpilot.common.User} User instance
             */
            User.create = function create(properties) {
                return new User(properties);
            };

            /**
             * Encodes the specified User message. Does not implicitly {@link genpilot.common.User.verify|verify} messages.
             * @function encode
             * @memberof genpilot.common.User
             * @static
             * @param {genpilot.common.IUser} message User message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            User.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
                if (message.username != null && Object.hasOwnProperty.call(message, "username"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.username);
                if (message.email != null && Object.hasOwnProperty.call(message, "email"))
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.email);
                if (message.avatar != null && Object.hasOwnProperty.call(message, "avatar"))
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.avatar);
                if (message.role != null && Object.hasOwnProperty.call(message, "role"))
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.role);
                if (message.preferences != null && Object.hasOwnProperty.call(message, "preferences"))
                    $root.genpilot.common.User.Preferences.encode(message.preferences, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
                return writer;
            };

            /**
             * Encodes the specified User message, length delimited. Does not implicitly {@link genpilot.common.User.verify|verify} messages.
             * @function encodeDelimited
             * @memberof genpilot.common.User
             * @static
             * @param {genpilot.common.IUser} message User message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            User.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a User message from the specified reader or buffer.
             * @function decode
             * @memberof genpilot.common.User
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {genpilot.common.User} User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            User.decode = function decode(reader, length, error) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.common.User();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.id = reader.string();
                            break;
                        }
                    case 2: {
                            message.username = reader.string();
                            break;
                        }
                    case 3: {
                            message.email = reader.string();
                            break;
                        }
                    case 4: {
                            message.avatar = reader.string();
                            break;
                        }
                    case 5: {
                            message.role = reader.string();
                            break;
                        }
                    case 6: {
                            message.preferences = $root.genpilot.common.User.Preferences.decode(reader, reader.uint32());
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
             * Decodes a User message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof genpilot.common.User
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {genpilot.common.User} User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            User.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a User message.
             * @function verify
             * @memberof genpilot.common.User
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            User.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                var properties = {};
                if (message.id != null && message.hasOwnProperty("id"))
                    if (!$util.isString(message.id))
                        return "id: string expected";
                if (message.username != null && message.hasOwnProperty("username"))
                    if (!$util.isString(message.username))
                        return "username: string expected";
                if (message.email != null && message.hasOwnProperty("email"))
                    if (!$util.isString(message.email))
                        return "email: string expected";
                if (message.avatar != null && message.hasOwnProperty("avatar")) {
                    properties._avatar = 1;
                    if (!$util.isString(message.avatar))
                        return "avatar: string expected";
                }
                if (message.role != null && message.hasOwnProperty("role"))
                    if (!$util.isString(message.role))
                        return "role: string expected";
                if (message.preferences != null && message.hasOwnProperty("preferences")) {
                    properties._preferences = 1;
                    {
                        var error = $root.genpilot.common.User.Preferences.verify(message.preferences);
                        if (error)
                            return "preferences." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a User message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof genpilot.common.User
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {genpilot.common.User} User
             */
            User.fromObject = function fromObject(object) {
                if (object instanceof $root.genpilot.common.User)
                    return object;
                var message = new $root.genpilot.common.User();
                if (object.id != null)
                    message.id = String(object.id);
                if (object.username != null)
                    message.username = String(object.username);
                if (object.email != null)
                    message.email = String(object.email);
                if (object.avatar != null)
                    message.avatar = String(object.avatar);
                if (object.role != null)
                    message.role = String(object.role);
                if (object.preferences != null) {
                    if (typeof object.preferences !== "object")
                        throw TypeError(".genpilot.common.User.preferences: object expected");
                    message.preferences = $root.genpilot.common.User.Preferences.fromObject(object.preferences);
                }
                return message;
            };

            /**
             * Creates a plain object from a User message. Also converts values to other types if specified.
             * @function toObject
             * @memberof genpilot.common.User
             * @static
             * @param {genpilot.common.User} message User
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            User.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.id = "";
                    object.username = "";
                    object.email = "";
                    object.role = "";
                }
                if (message.id != null && message.hasOwnProperty("id"))
                    object.id = message.id;
                if (message.username != null && message.hasOwnProperty("username"))
                    object.username = message.username;
                if (message.email != null && message.hasOwnProperty("email"))
                    object.email = message.email;
                if (message.avatar != null && message.hasOwnProperty("avatar")) {
                    object.avatar = message.avatar;
                    if (options.oneofs)
                        object._avatar = "avatar";
                }
                if (message.role != null && message.hasOwnProperty("role"))
                    object.role = message.role;
                if (message.preferences != null && message.hasOwnProperty("preferences")) {
                    object.preferences = $root.genpilot.common.User.Preferences.toObject(message.preferences, options);
                    if (options.oneofs)
                        object._preferences = "preferences";
                }
                return object;
            };

            /**
             * Converts this User to JSON.
             * @function toJSON
             * @memberof genpilot.common.User
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            User.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for User
             * @function getTypeUrl
             * @memberof genpilot.common.User
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            User.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/genpilot.common.User";
            };

            User.Preferences = (function() {

                /**
                 * Properties of a Preferences.
                 * @memberof genpilot.common.User
                 * @interface IPreferences
                 * @property {boolean|null} [darkMode] Preferences darkMode
                 * @property {string|null} [language] Preferences language
                 * @property {boolean|null} [notifications] Preferences notifications
                 */

                /**
                 * Constructs a new Preferences.
                 * @memberof genpilot.common.User
                 * @classdesc Represents a Preferences.
                 * @implements IPreferences
                 * @constructor
                 * @param {genpilot.common.User.IPreferences=} [properties] Properties to set
                 */
                function Preferences(properties) {
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * Preferences darkMode.
                 * @member {boolean} darkMode
                 * @memberof genpilot.common.User.Preferences
                 * @instance
                 */
                Preferences.prototype.darkMode = false;

                /**
                 * Preferences language.
                 * @member {string} language
                 * @memberof genpilot.common.User.Preferences
                 * @instance
                 */
                Preferences.prototype.language = "";

                /**
                 * Preferences notifications.
                 * @member {boolean} notifications
                 * @memberof genpilot.common.User.Preferences
                 * @instance
                 */
                Preferences.prototype.notifications = false;

                /**
                 * Creates a new Preferences instance using the specified properties.
                 * @function create
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {genpilot.common.User.IPreferences=} [properties] Properties to set
                 * @returns {genpilot.common.User.Preferences} Preferences instance
                 */
                Preferences.create = function create(properties) {
                    return new Preferences(properties);
                };

                /**
                 * Encodes the specified Preferences message. Does not implicitly {@link genpilot.common.User.Preferences.verify|verify} messages.
                 * @function encode
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {genpilot.common.User.IPreferences} message Preferences message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                Preferences.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.darkMode != null && Object.hasOwnProperty.call(message, "darkMode"))
                        writer.uint32(/* id 1, wireType 0 =*/8).bool(message.darkMode);
                    if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.language);
                    if (message.notifications != null && Object.hasOwnProperty.call(message, "notifications"))
                        writer.uint32(/* id 3, wireType 0 =*/24).bool(message.notifications);
                    return writer;
                };

                /**
                 * Encodes the specified Preferences message, length delimited. Does not implicitly {@link genpilot.common.User.Preferences.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {genpilot.common.User.IPreferences} message Preferences message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                Preferences.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a Preferences message from the specified reader or buffer.
                 * @function decode
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {genpilot.common.User.Preferences} Preferences
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                Preferences.decode = function decode(reader, length, error) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.common.User.Preferences();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        if (tag === error)
                            break;
                        switch (tag >>> 3) {
                        case 1: {
                                message.darkMode = reader.bool();
                                break;
                            }
                        case 2: {
                                message.language = reader.string();
                                break;
                            }
                        case 3: {
                                message.notifications = reader.bool();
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
                 * Decodes a Preferences message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {genpilot.common.User.Preferences} Preferences
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                Preferences.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a Preferences message.
                 * @function verify
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                Preferences.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.darkMode != null && message.hasOwnProperty("darkMode"))
                        if (typeof message.darkMode !== "boolean")
                            return "darkMode: boolean expected";
                    if (message.language != null && message.hasOwnProperty("language"))
                        if (!$util.isString(message.language))
                            return "language: string expected";
                    if (message.notifications != null && message.hasOwnProperty("notifications"))
                        if (typeof message.notifications !== "boolean")
                            return "notifications: boolean expected";
                    return null;
                };

                /**
                 * Creates a Preferences message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {genpilot.common.User.Preferences} Preferences
                 */
                Preferences.fromObject = function fromObject(object) {
                    if (object instanceof $root.genpilot.common.User.Preferences)
                        return object;
                    var message = new $root.genpilot.common.User.Preferences();
                    if (object.darkMode != null)
                        message.darkMode = Boolean(object.darkMode);
                    if (object.language != null)
                        message.language = String(object.language);
                    if (object.notifications != null)
                        message.notifications = Boolean(object.notifications);
                    return message;
                };

                /**
                 * Creates a plain object from a Preferences message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {genpilot.common.User.Preferences} message Preferences
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                Preferences.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    var object = {};
                    if (options.defaults) {
                        object.darkMode = false;
                        object.language = "";
                        object.notifications = false;
                    }
                    if (message.darkMode != null && message.hasOwnProperty("darkMode"))
                        object.darkMode = message.darkMode;
                    if (message.language != null && message.hasOwnProperty("language"))
                        object.language = message.language;
                    if (message.notifications != null && message.hasOwnProperty("notifications"))
                        object.notifications = message.notifications;
                    return object;
                };

                /**
                 * Converts this Preferences to JSON.
                 * @function toJSON
                 * @memberof genpilot.common.User.Preferences
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                Preferences.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for Preferences
                 * @function getTypeUrl
                 * @memberof genpilot.common.User.Preferences
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                Preferences.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/genpilot.common.User.Preferences";
                };

                return Preferences;
            })();

            return User;
        })();

        common.Session = (function() {

            /**
             * Properties of a Session.
             * @memberof genpilot.common
             * @interface ISession
             * @property {string|null} [id] Session id
             * @property {string|null} [title] Session title
             * @property {string|null} [createdAt] Session createdAt
             * @property {string|null} [updatedAt] Session updatedAt
             * @property {number|null} [messageCount] Session messageCount
             */

            /**
             * Constructs a new Session.
             * @memberof genpilot.common
             * @classdesc Represents a Session.
             * @implements ISession
             * @constructor
             * @param {genpilot.common.ISession=} [properties] Properties to set
             */
            function Session(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Session id.
             * @member {string} id
             * @memberof genpilot.common.Session
             * @instance
             */
            Session.prototype.id = "";

            /**
             * Session title.
             * @member {string} title
             * @memberof genpilot.common.Session
             * @instance
             */
            Session.prototype.title = "";

            /**
             * Session createdAt.
             * @member {string} createdAt
             * @memberof genpilot.common.Session
             * @instance
             */
            Session.prototype.createdAt = "";

            /**
             * Session updatedAt.
             * @member {string} updatedAt
             * @memberof genpilot.common.Session
             * @instance
             */
            Session.prototype.updatedAt = "";

            /**
             * Session messageCount.
             * @member {number} messageCount
             * @memberof genpilot.common.Session
             * @instance
             */
            Session.prototype.messageCount = 0;

            /**
             * Creates a new Session instance using the specified properties.
             * @function create
             * @memberof genpilot.common.Session
             * @static
             * @param {genpilot.common.ISession=} [properties] Properties to set
             * @returns {genpilot.common.Session} Session instance
             */
            Session.create = function create(properties) {
                return new Session(properties);
            };

            /**
             * Encodes the specified Session message. Does not implicitly {@link genpilot.common.Session.verify|verify} messages.
             * @function encode
             * @memberof genpilot.common.Session
             * @static
             * @param {genpilot.common.ISession} message Session message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Session.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
                if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.title);
                if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.createdAt);
                if (message.updatedAt != null && Object.hasOwnProperty.call(message, "updatedAt"))
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.updatedAt);
                if (message.messageCount != null && Object.hasOwnProperty.call(message, "messageCount"))
                    writer.uint32(/* id 5, wireType 0 =*/40).int32(message.messageCount);
                return writer;
            };

            /**
             * Encodes the specified Session message, length delimited. Does not implicitly {@link genpilot.common.Session.verify|verify} messages.
             * @function encodeDelimited
             * @memberof genpilot.common.Session
             * @static
             * @param {genpilot.common.ISession} message Session message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Session.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Session message from the specified reader or buffer.
             * @function decode
             * @memberof genpilot.common.Session
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {genpilot.common.Session} Session
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Session.decode = function decode(reader, length, error) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.common.Session();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.id = reader.string();
                            break;
                        }
                    case 2: {
                            message.title = reader.string();
                            break;
                        }
                    case 3: {
                            message.createdAt = reader.string();
                            break;
                        }
                    case 4: {
                            message.updatedAt = reader.string();
                            break;
                        }
                    case 5: {
                            message.messageCount = reader.int32();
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
             * Decodes a Session message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof genpilot.common.Session
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {genpilot.common.Session} Session
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Session.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Session message.
             * @function verify
             * @memberof genpilot.common.Session
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Session.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.id != null && message.hasOwnProperty("id"))
                    if (!$util.isString(message.id))
                        return "id: string expected";
                if (message.title != null && message.hasOwnProperty("title"))
                    if (!$util.isString(message.title))
                        return "title: string expected";
                if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                    if (!$util.isString(message.createdAt))
                        return "createdAt: string expected";
                if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                    if (!$util.isString(message.updatedAt))
                        return "updatedAt: string expected";
                if (message.messageCount != null && message.hasOwnProperty("messageCount"))
                    if (!$util.isInteger(message.messageCount))
                        return "messageCount: integer expected";
                return null;
            };

            /**
             * Creates a Session message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof genpilot.common.Session
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {genpilot.common.Session} Session
             */
            Session.fromObject = function fromObject(object) {
                if (object instanceof $root.genpilot.common.Session)
                    return object;
                var message = new $root.genpilot.common.Session();
                if (object.id != null)
                    message.id = String(object.id);
                if (object.title != null)
                    message.title = String(object.title);
                if (object.createdAt != null)
                    message.createdAt = String(object.createdAt);
                if (object.updatedAt != null)
                    message.updatedAt = String(object.updatedAt);
                if (object.messageCount != null)
                    message.messageCount = object.messageCount | 0;
                return message;
            };

            /**
             * Creates a plain object from a Session message. Also converts values to other types if specified.
             * @function toObject
             * @memberof genpilot.common.Session
             * @static
             * @param {genpilot.common.Session} message Session
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Session.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.id = "";
                    object.title = "";
                    object.createdAt = "";
                    object.updatedAt = "";
                    object.messageCount = 0;
                }
                if (message.id != null && message.hasOwnProperty("id"))
                    object.id = message.id;
                if (message.title != null && message.hasOwnProperty("title"))
                    object.title = message.title;
                if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                    object.createdAt = message.createdAt;
                if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                    object.updatedAt = message.updatedAt;
                if (message.messageCount != null && message.hasOwnProperty("messageCount"))
                    object.messageCount = message.messageCount;
                return object;
            };

            /**
             * Converts this Session to JSON.
             * @function toJSON
             * @memberof genpilot.common.Session
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Session.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Session
             * @function getTypeUrl
             * @memberof genpilot.common.Session
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Session.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/genpilot.common.Session";
            };

            return Session;
        })();

        common.ArticleItem = (function() {

            /**
             * Properties of an ArticleItem.
             * @memberof genpilot.common
             * @interface IArticleItem
             * @property {string|null} [stringId] ArticleItem stringId
             * @property {number|null} [intId] ArticleItem intId
             * @property {string|null} [title] ArticleItem title
             * @property {Array.<string>|null} [authors] ArticleItem authors
             * @property {string|null} [abstract] ArticleItem abstract
             * @property {string|null} [publishDate] ArticleItem publishDate
             * @property {string|null} [journal] ArticleItem journal
             * @property {string|null} [publisher] ArticleItem publisher
             * @property {string|null} [type] ArticleItem type
             * @property {number|null} [citations] ArticleItem citations
             * @property {boolean|null} [isFavorite] ArticleItem isFavorite
             * @property {string|null} [doi] ArticleItem doi
             * @property {Array.<string>|null} [keywords] ArticleItem keywords
             * @property {boolean|null} [imageUrlBool] ArticleItem imageUrlBool
             * @property {string|null} [imageUrlString] ArticleItem imageUrlString
             * @property {boolean|null} [isOa] ArticleItem isOa
             */

            /**
             * Constructs a new ArticleItem.
             * @memberof genpilot.common
             * @classdesc Represents an ArticleItem.
             * @implements IArticleItem
             * @constructor
             * @param {genpilot.common.IArticleItem=} [properties] Properties to set
             */
            function ArticleItem(properties) {
                this.authors = [];
                this.keywords = [];
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ArticleItem stringId.
             * @member {string|null|undefined} stringId
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.stringId = null;

            /**
             * ArticleItem intId.
             * @member {number|null|undefined} intId
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.intId = null;

            /**
             * ArticleItem title.
             * @member {string} title
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.title = "";

            /**
             * ArticleItem authors.
             * @member {Array.<string>} authors
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.authors = $util.emptyArray;

            /**
             * ArticleItem abstract.
             * @member {string} abstract
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.abstract = "";

            /**
             * ArticleItem publishDate.
             * @member {string} publishDate
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.publishDate = "";

            /**
             * ArticleItem journal.
             * @member {string|null|undefined} journal
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.journal = null;

            /**
             * ArticleItem publisher.
             * @member {string|null|undefined} publisher
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.publisher = null;

            /**
             * ArticleItem type.
             * @member {string} type
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.type = "";

            /**
             * ArticleItem citations.
             * @member {number} citations
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.citations = 0;

            /**
             * ArticleItem isFavorite.
             * @member {boolean} isFavorite
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.isFavorite = false;

            /**
             * ArticleItem doi.
             * @member {string|null|undefined} doi
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.doi = null;

            /**
             * ArticleItem keywords.
             * @member {Array.<string>} keywords
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.keywords = $util.emptyArray;

            /**
             * ArticleItem imageUrlBool.
             * @member {boolean|null|undefined} imageUrlBool
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.imageUrlBool = null;

            /**
             * ArticleItem imageUrlString.
             * @member {string|null|undefined} imageUrlString
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.imageUrlString = null;

            /**
             * ArticleItem isOa.
             * @member {boolean|null|undefined} isOa
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            ArticleItem.prototype.isOa = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            /**
             * ArticleItem idOneof.
             * @member {"stringId"|"intId"|undefined} idOneof
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            Object.defineProperty(ArticleItem.prototype, "idOneof", {
                get: $util.oneOfGetter($oneOfFields = ["stringId", "intId"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * ArticleItem _journal.
             * @member {"journal"|undefined} _journal
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            Object.defineProperty(ArticleItem.prototype, "_journal", {
                get: $util.oneOfGetter($oneOfFields = ["journal"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * ArticleItem _publisher.
             * @member {"publisher"|undefined} _publisher
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            Object.defineProperty(ArticleItem.prototype, "_publisher", {
                get: $util.oneOfGetter($oneOfFields = ["publisher"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * ArticleItem _doi.
             * @member {"doi"|undefined} _doi
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            Object.defineProperty(ArticleItem.prototype, "_doi", {
                get: $util.oneOfGetter($oneOfFields = ["doi"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * ArticleItem imageUrlOneof.
             * @member {"imageUrlBool"|"imageUrlString"|undefined} imageUrlOneof
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            Object.defineProperty(ArticleItem.prototype, "imageUrlOneof", {
                get: $util.oneOfGetter($oneOfFields = ["imageUrlBool", "imageUrlString"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * ArticleItem _isOa.
             * @member {"isOa"|undefined} _isOa
             * @memberof genpilot.common.ArticleItem
             * @instance
             */
            Object.defineProperty(ArticleItem.prototype, "_isOa", {
                get: $util.oneOfGetter($oneOfFields = ["isOa"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new ArticleItem instance using the specified properties.
             * @function create
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {genpilot.common.IArticleItem=} [properties] Properties to set
             * @returns {genpilot.common.ArticleItem} ArticleItem instance
             */
            ArticleItem.create = function create(properties) {
                return new ArticleItem(properties);
            };

            /**
             * Encodes the specified ArticleItem message. Does not implicitly {@link genpilot.common.ArticleItem.verify|verify} messages.
             * @function encode
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {genpilot.common.IArticleItem} message ArticleItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ArticleItem.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.stringId != null && Object.hasOwnProperty.call(message, "stringId"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.stringId);
                if (message.intId != null && Object.hasOwnProperty.call(message, "intId"))
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.intId);
                if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.title);
                if (message.authors != null && message.authors.length)
                    for (var i = 0; i < message.authors.length; ++i)
                        writer.uint32(/* id 4, wireType 2 =*/34).string(message.authors[i]);
                if (message.abstract != null && Object.hasOwnProperty.call(message, "abstract"))
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.abstract);
                if (message.publishDate != null && Object.hasOwnProperty.call(message, "publishDate"))
                    writer.uint32(/* id 6, wireType 2 =*/50).string(message.publishDate);
                if (message.journal != null && Object.hasOwnProperty.call(message, "journal"))
                    writer.uint32(/* id 7, wireType 2 =*/58).string(message.journal);
                if (message.publisher != null && Object.hasOwnProperty.call(message, "publisher"))
                    writer.uint32(/* id 8, wireType 2 =*/66).string(message.publisher);
                if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                    writer.uint32(/* id 9, wireType 2 =*/74).string(message.type);
                if (message.citations != null && Object.hasOwnProperty.call(message, "citations"))
                    writer.uint32(/* id 10, wireType 0 =*/80).int32(message.citations);
                if (message.isFavorite != null && Object.hasOwnProperty.call(message, "isFavorite"))
                    writer.uint32(/* id 11, wireType 0 =*/88).bool(message.isFavorite);
                if (message.doi != null && Object.hasOwnProperty.call(message, "doi"))
                    writer.uint32(/* id 12, wireType 2 =*/98).string(message.doi);
                if (message.keywords != null && message.keywords.length)
                    for (var i = 0; i < message.keywords.length; ++i)
                        writer.uint32(/* id 13, wireType 2 =*/106).string(message.keywords[i]);
                if (message.imageUrlBool != null && Object.hasOwnProperty.call(message, "imageUrlBool"))
                    writer.uint32(/* id 14, wireType 0 =*/112).bool(message.imageUrlBool);
                if (message.imageUrlString != null && Object.hasOwnProperty.call(message, "imageUrlString"))
                    writer.uint32(/* id 15, wireType 2 =*/122).string(message.imageUrlString);
                if (message.isOa != null && Object.hasOwnProperty.call(message, "isOa"))
                    writer.uint32(/* id 16, wireType 0 =*/128).bool(message.isOa);
                return writer;
            };

            /**
             * Encodes the specified ArticleItem message, length delimited. Does not implicitly {@link genpilot.common.ArticleItem.verify|verify} messages.
             * @function encodeDelimited
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {genpilot.common.IArticleItem} message ArticleItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ArticleItem.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes an ArticleItem message from the specified reader or buffer.
             * @function decode
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {genpilot.common.ArticleItem} ArticleItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ArticleItem.decode = function decode(reader, length, error) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.common.ArticleItem();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.stringId = reader.string();
                            break;
                        }
                    case 2: {
                            message.intId = reader.int32();
                            break;
                        }
                    case 3: {
                            message.title = reader.string();
                            break;
                        }
                    case 4: {
                            if (!(message.authors && message.authors.length))
                                message.authors = [];
                            message.authors.push(reader.string());
                            break;
                        }
                    case 5: {
                            message.abstract = reader.string();
                            break;
                        }
                    case 6: {
                            message.publishDate = reader.string();
                            break;
                        }
                    case 7: {
                            message.journal = reader.string();
                            break;
                        }
                    case 8: {
                            message.publisher = reader.string();
                            break;
                        }
                    case 9: {
                            message.type = reader.string();
                            break;
                        }
                    case 10: {
                            message.citations = reader.int32();
                            break;
                        }
                    case 11: {
                            message.isFavorite = reader.bool();
                            break;
                        }
                    case 12: {
                            message.doi = reader.string();
                            break;
                        }
                    case 13: {
                            if (!(message.keywords && message.keywords.length))
                                message.keywords = [];
                            message.keywords.push(reader.string());
                            break;
                        }
                    case 14: {
                            message.imageUrlBool = reader.bool();
                            break;
                        }
                    case 15: {
                            message.imageUrlString = reader.string();
                            break;
                        }
                    case 16: {
                            message.isOa = reader.bool();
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
             * Decodes an ArticleItem message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {genpilot.common.ArticleItem} ArticleItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ArticleItem.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies an ArticleItem message.
             * @function verify
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ArticleItem.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                var properties = {};
                if (message.stringId != null && message.hasOwnProperty("stringId")) {
                    properties.idOneof = 1;
                    if (!$util.isString(message.stringId))
                        return "stringId: string expected";
                }
                if (message.intId != null && message.hasOwnProperty("intId")) {
                    if (properties.idOneof === 1)
                        return "idOneof: multiple values";
                    properties.idOneof = 1;
                    if (!$util.isInteger(message.intId))
                        return "intId: integer expected";
                }
                if (message.title != null && message.hasOwnProperty("title"))
                    if (!$util.isString(message.title))
                        return "title: string expected";
                if (message.authors != null && message.hasOwnProperty("authors")) {
                    if (!Array.isArray(message.authors))
                        return "authors: array expected";
                    for (var i = 0; i < message.authors.length; ++i)
                        if (!$util.isString(message.authors[i]))
                            return "authors: string[] expected";
                }
                if (message.abstract != null && message.hasOwnProperty("abstract"))
                    if (!$util.isString(message.abstract))
                        return "abstract: string expected";
                if (message.publishDate != null && message.hasOwnProperty("publishDate"))
                    if (!$util.isString(message.publishDate))
                        return "publishDate: string expected";
                if (message.journal != null && message.hasOwnProperty("journal")) {
                    properties._journal = 1;
                    if (!$util.isString(message.journal))
                        return "journal: string expected";
                }
                if (message.publisher != null && message.hasOwnProperty("publisher")) {
                    properties._publisher = 1;
                    if (!$util.isString(message.publisher))
                        return "publisher: string expected";
                }
                if (message.type != null && message.hasOwnProperty("type"))
                    if (!$util.isString(message.type))
                        return "type: string expected";
                if (message.citations != null && message.hasOwnProperty("citations"))
                    if (!$util.isInteger(message.citations))
                        return "citations: integer expected";
                if (message.isFavorite != null && message.hasOwnProperty("isFavorite"))
                    if (typeof message.isFavorite !== "boolean")
                        return "isFavorite: boolean expected";
                if (message.doi != null && message.hasOwnProperty("doi")) {
                    properties._doi = 1;
                    if (!$util.isString(message.doi))
                        return "doi: string expected";
                }
                if (message.keywords != null && message.hasOwnProperty("keywords")) {
                    if (!Array.isArray(message.keywords))
                        return "keywords: array expected";
                    for (var i = 0; i < message.keywords.length; ++i)
                        if (!$util.isString(message.keywords[i]))
                            return "keywords: string[] expected";
                }
                if (message.imageUrlBool != null && message.hasOwnProperty("imageUrlBool")) {
                    properties.imageUrlOneof = 1;
                    if (typeof message.imageUrlBool !== "boolean")
                        return "imageUrlBool: boolean expected";
                }
                if (message.imageUrlString != null && message.hasOwnProperty("imageUrlString")) {
                    if (properties.imageUrlOneof === 1)
                        return "imageUrlOneof: multiple values";
                    properties.imageUrlOneof = 1;
                    if (!$util.isString(message.imageUrlString))
                        return "imageUrlString: string expected";
                }
                if (message.isOa != null && message.hasOwnProperty("isOa")) {
                    properties._isOa = 1;
                    if (typeof message.isOa !== "boolean")
                        return "isOa: boolean expected";
                }
                return null;
            };

            /**
             * Creates an ArticleItem message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {genpilot.common.ArticleItem} ArticleItem
             */
            ArticleItem.fromObject = function fromObject(object) {
                if (object instanceof $root.genpilot.common.ArticleItem)
                    return object;
                var message = new $root.genpilot.common.ArticleItem();
                if (object.stringId != null)
                    message.stringId = String(object.stringId);
                if (object.intId != null)
                    message.intId = object.intId | 0;
                if (object.title != null)
                    message.title = String(object.title);
                if (object.authors) {
                    if (!Array.isArray(object.authors))
                        throw TypeError(".genpilot.common.ArticleItem.authors: array expected");
                    message.authors = [];
                    for (var i = 0; i < object.authors.length; ++i)
                        message.authors[i] = String(object.authors[i]);
                }
                if (object.abstract != null)
                    message.abstract = String(object.abstract);
                if (object.publishDate != null)
                    message.publishDate = String(object.publishDate);
                if (object.journal != null)
                    message.journal = String(object.journal);
                if (object.publisher != null)
                    message.publisher = String(object.publisher);
                if (object.type != null)
                    message.type = String(object.type);
                if (object.citations != null)
                    message.citations = object.citations | 0;
                if (object.isFavorite != null)
                    message.isFavorite = Boolean(object.isFavorite);
                if (object.doi != null)
                    message.doi = String(object.doi);
                if (object.keywords) {
                    if (!Array.isArray(object.keywords))
                        throw TypeError(".genpilot.common.ArticleItem.keywords: array expected");
                    message.keywords = [];
                    for (var i = 0; i < object.keywords.length; ++i)
                        message.keywords[i] = String(object.keywords[i]);
                }
                if (object.imageUrlBool != null)
                    message.imageUrlBool = Boolean(object.imageUrlBool);
                if (object.imageUrlString != null)
                    message.imageUrlString = String(object.imageUrlString);
                if (object.isOa != null)
                    message.isOa = Boolean(object.isOa);
                return message;
            };

            /**
             * Creates a plain object from an ArticleItem message. Also converts values to other types if specified.
             * @function toObject
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {genpilot.common.ArticleItem} message ArticleItem
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ArticleItem.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.arrays || options.defaults) {
                    object.authors = [];
                    object.keywords = [];
                }
                if (options.defaults) {
                    object.title = "";
                    object.abstract = "";
                    object.publishDate = "";
                    object.type = "";
                    object.citations = 0;
                    object.isFavorite = false;
                }
                if (message.stringId != null && message.hasOwnProperty("stringId")) {
                    object.stringId = message.stringId;
                    if (options.oneofs)
                        object.idOneof = "stringId";
                }
                if (message.intId != null && message.hasOwnProperty("intId")) {
                    object.intId = message.intId;
                    if (options.oneofs)
                        object.idOneof = "intId";
                }
                if (message.title != null && message.hasOwnProperty("title"))
                    object.title = message.title;
                if (message.authors && message.authors.length) {
                    object.authors = [];
                    for (var j = 0; j < message.authors.length; ++j)
                        object.authors[j] = message.authors[j];
                }
                if (message.abstract != null && message.hasOwnProperty("abstract"))
                    object.abstract = message.abstract;
                if (message.publishDate != null && message.hasOwnProperty("publishDate"))
                    object.publishDate = message.publishDate;
                if (message.journal != null && message.hasOwnProperty("journal")) {
                    object.journal = message.journal;
                    if (options.oneofs)
                        object._journal = "journal";
                }
                if (message.publisher != null && message.hasOwnProperty("publisher")) {
                    object.publisher = message.publisher;
                    if (options.oneofs)
                        object._publisher = "publisher";
                }
                if (message.type != null && message.hasOwnProperty("type"))
                    object.type = message.type;
                if (message.citations != null && message.hasOwnProperty("citations"))
                    object.citations = message.citations;
                if (message.isFavorite != null && message.hasOwnProperty("isFavorite"))
                    object.isFavorite = message.isFavorite;
                if (message.doi != null && message.hasOwnProperty("doi")) {
                    object.doi = message.doi;
                    if (options.oneofs)
                        object._doi = "doi";
                }
                if (message.keywords && message.keywords.length) {
                    object.keywords = [];
                    for (var j = 0; j < message.keywords.length; ++j)
                        object.keywords[j] = message.keywords[j];
                }
                if (message.imageUrlBool != null && message.hasOwnProperty("imageUrlBool")) {
                    object.imageUrlBool = message.imageUrlBool;
                    if (options.oneofs)
                        object.imageUrlOneof = "imageUrlBool";
                }
                if (message.imageUrlString != null && message.hasOwnProperty("imageUrlString")) {
                    object.imageUrlString = message.imageUrlString;
                    if (options.oneofs)
                        object.imageUrlOneof = "imageUrlString";
                }
                if (message.isOa != null && message.hasOwnProperty("isOa")) {
                    object.isOa = message.isOa;
                    if (options.oneofs)
                        object._isOa = "isOa";
                }
                return object;
            };

            /**
             * Converts this ArticleItem to JSON.
             * @function toJSON
             * @memberof genpilot.common.ArticleItem
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ArticleItem.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for ArticleItem
             * @function getTypeUrl
             * @memberof genpilot.common.ArticleItem
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            ArticleItem.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/genpilot.common.ArticleItem";
            };

            return ArticleItem;
        })();

        common.ApiResponse = (function() {

            /**
             * Properties of an ApiResponse.
             * @memberof genpilot.common
             * @interface IApiResponse
             * @property {boolean|null} [success] ApiResponse success
             * @property {string|null} [message] ApiResponse message
             * @property {number|null} [code] ApiResponse code
             */

            /**
             * Constructs a new ApiResponse.
             * @memberof genpilot.common
             * @classdesc Represents an ApiResponse.
             * @implements IApiResponse
             * @constructor
             * @param {genpilot.common.IApiResponse=} [properties] Properties to set
             */
            function ApiResponse(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ApiResponse success.
             * @member {boolean} success
             * @memberof genpilot.common.ApiResponse
             * @instance
             */
            ApiResponse.prototype.success = false;

            /**
             * ApiResponse message.
             * @member {string} message
             * @memberof genpilot.common.ApiResponse
             * @instance
             */
            ApiResponse.prototype.message = "";

            /**
             * ApiResponse code.
             * @member {number} code
             * @memberof genpilot.common.ApiResponse
             * @instance
             */
            ApiResponse.prototype.code = 0;

            /**
             * Creates a new ApiResponse instance using the specified properties.
             * @function create
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {genpilot.common.IApiResponse=} [properties] Properties to set
             * @returns {genpilot.common.ApiResponse} ApiResponse instance
             */
            ApiResponse.create = function create(properties) {
                return new ApiResponse(properties);
            };

            /**
             * Encodes the specified ApiResponse message. Does not implicitly {@link genpilot.common.ApiResponse.verify|verify} messages.
             * @function encode
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {genpilot.common.IApiResponse} message ApiResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ApiResponse.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.success != null && Object.hasOwnProperty.call(message, "success"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
                if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
                if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.code);
                return writer;
            };

            /**
             * Encodes the specified ApiResponse message, length delimited. Does not implicitly {@link genpilot.common.ApiResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {genpilot.common.IApiResponse} message ApiResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ApiResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes an ApiResponse message from the specified reader or buffer.
             * @function decode
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {genpilot.common.ApiResponse} ApiResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ApiResponse.decode = function decode(reader, length, error) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.common.ApiResponse();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.success = reader.bool();
                            break;
                        }
                    case 2: {
                            message.message = reader.string();
                            break;
                        }
                    case 3: {
                            message.code = reader.int32();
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
             * Decodes an ApiResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {genpilot.common.ApiResponse} ApiResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ApiResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies an ApiResponse message.
             * @function verify
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ApiResponse.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.success != null && message.hasOwnProperty("success"))
                    if (typeof message.success !== "boolean")
                        return "success: boolean expected";
                if (message.message != null && message.hasOwnProperty("message"))
                    if (!$util.isString(message.message))
                        return "message: string expected";
                if (message.code != null && message.hasOwnProperty("code"))
                    if (!$util.isInteger(message.code))
                        return "code: integer expected";
                return null;
            };

            /**
             * Creates an ApiResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {genpilot.common.ApiResponse} ApiResponse
             */
            ApiResponse.fromObject = function fromObject(object) {
                if (object instanceof $root.genpilot.common.ApiResponse)
                    return object;
                var message = new $root.genpilot.common.ApiResponse();
                if (object.success != null)
                    message.success = Boolean(object.success);
                if (object.message != null)
                    message.message = String(object.message);
                if (object.code != null)
                    message.code = object.code | 0;
                return message;
            };

            /**
             * Creates a plain object from an ApiResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {genpilot.common.ApiResponse} message ApiResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ApiResponse.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.success = false;
                    object.message = "";
                    object.code = 0;
                }
                if (message.success != null && message.hasOwnProperty("success"))
                    object.success = message.success;
                if (message.message != null && message.hasOwnProperty("message"))
                    object.message = message.message;
                if (message.code != null && message.hasOwnProperty("code"))
                    object.code = message.code;
                return object;
            };

            /**
             * Converts this ApiResponse to JSON.
             * @function toJSON
             * @memberof genpilot.common.ApiResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ApiResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for ApiResponse
             * @function getTypeUrl
             * @memberof genpilot.common.ApiResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            ApiResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/genpilot.common.ApiResponse";
            };

            return ApiResponse;
        })();

        common.PaginationRequest = (function() {

            /**
             * Properties of a PaginationRequest.
             * @memberof genpilot.common
             * @interface IPaginationRequest
             * @property {number|null} [page] PaginationRequest page
             * @property {number|null} [pageSize] PaginationRequest pageSize
             */

            /**
             * Constructs a new PaginationRequest.
             * @memberof genpilot.common
             * @classdesc Represents a PaginationRequest.
             * @implements IPaginationRequest
             * @constructor
             * @param {genpilot.common.IPaginationRequest=} [properties] Properties to set
             */
            function PaginationRequest(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * PaginationRequest page.
             * @member {number} page
             * @memberof genpilot.common.PaginationRequest
             * @instance
             */
            PaginationRequest.prototype.page = 0;

            /**
             * PaginationRequest pageSize.
             * @member {number} pageSize
             * @memberof genpilot.common.PaginationRequest
             * @instance
             */
            PaginationRequest.prototype.pageSize = 0;

            /**
             * Creates a new PaginationRequest instance using the specified properties.
             * @function create
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {genpilot.common.IPaginationRequest=} [properties] Properties to set
             * @returns {genpilot.common.PaginationRequest} PaginationRequest instance
             */
            PaginationRequest.create = function create(properties) {
                return new PaginationRequest(properties);
            };

            /**
             * Encodes the specified PaginationRequest message. Does not implicitly {@link genpilot.common.PaginationRequest.verify|verify} messages.
             * @function encode
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {genpilot.common.IPaginationRequest} message PaginationRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PaginationRequest.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.page != null && Object.hasOwnProperty.call(message, "page"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.page);
                if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.pageSize);
                return writer;
            };

            /**
             * Encodes the specified PaginationRequest message, length delimited. Does not implicitly {@link genpilot.common.PaginationRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {genpilot.common.IPaginationRequest} message PaginationRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PaginationRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a PaginationRequest message from the specified reader or buffer.
             * @function decode
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {genpilot.common.PaginationRequest} PaginationRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PaginationRequest.decode = function decode(reader, length, error) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.common.PaginationRequest();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.page = reader.int32();
                            break;
                        }
                    case 2: {
                            message.pageSize = reader.int32();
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
             * Decodes a PaginationRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {genpilot.common.PaginationRequest} PaginationRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PaginationRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a PaginationRequest message.
             * @function verify
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PaginationRequest.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.page != null && message.hasOwnProperty("page"))
                    if (!$util.isInteger(message.page))
                        return "page: integer expected";
                if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                    if (!$util.isInteger(message.pageSize))
                        return "pageSize: integer expected";
                return null;
            };

            /**
             * Creates a PaginationRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {genpilot.common.PaginationRequest} PaginationRequest
             */
            PaginationRequest.fromObject = function fromObject(object) {
                if (object instanceof $root.genpilot.common.PaginationRequest)
                    return object;
                var message = new $root.genpilot.common.PaginationRequest();
                if (object.page != null)
                    message.page = object.page | 0;
                if (object.pageSize != null)
                    message.pageSize = object.pageSize | 0;
                return message;
            };

            /**
             * Creates a plain object from a PaginationRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {genpilot.common.PaginationRequest} message PaginationRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PaginationRequest.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.page = 0;
                    object.pageSize = 0;
                }
                if (message.page != null && message.hasOwnProperty("page"))
                    object.page = message.page;
                if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                    object.pageSize = message.pageSize;
                return object;
            };

            /**
             * Converts this PaginationRequest to JSON.
             * @function toJSON
             * @memberof genpilot.common.PaginationRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PaginationRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for PaginationRequest
             * @function getTypeUrl
             * @memberof genpilot.common.PaginationRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            PaginationRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/genpilot.common.PaginationRequest";
            };

            return PaginationRequest;
        })();

        common.PaginationResponse = (function() {

            /**
             * Properties of a PaginationResponse.
             * @memberof genpilot.common
             * @interface IPaginationResponse
             * @property {number|null} [total] PaginationResponse total
             * @property {number|null} [page] PaginationResponse page
             * @property {number|null} [pageSize] PaginationResponse pageSize
             * @property {number|null} [totalPages] PaginationResponse totalPages
             */

            /**
             * Constructs a new PaginationResponse.
             * @memberof genpilot.common
             * @classdesc Represents a PaginationResponse.
             * @implements IPaginationResponse
             * @constructor
             * @param {genpilot.common.IPaginationResponse=} [properties] Properties to set
             */
            function PaginationResponse(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * PaginationResponse total.
             * @member {number} total
             * @memberof genpilot.common.PaginationResponse
             * @instance
             */
            PaginationResponse.prototype.total = 0;

            /**
             * PaginationResponse page.
             * @member {number} page
             * @memberof genpilot.common.PaginationResponse
             * @instance
             */
            PaginationResponse.prototype.page = 0;

            /**
             * PaginationResponse pageSize.
             * @member {number} pageSize
             * @memberof genpilot.common.PaginationResponse
             * @instance
             */
            PaginationResponse.prototype.pageSize = 0;

            /**
             * PaginationResponse totalPages.
             * @member {number} totalPages
             * @memberof genpilot.common.PaginationResponse
             * @instance
             */
            PaginationResponse.prototype.totalPages = 0;

            /**
             * Creates a new PaginationResponse instance using the specified properties.
             * @function create
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {genpilot.common.IPaginationResponse=} [properties] Properties to set
             * @returns {genpilot.common.PaginationResponse} PaginationResponse instance
             */
            PaginationResponse.create = function create(properties) {
                return new PaginationResponse(properties);
            };

            /**
             * Encodes the specified PaginationResponse message. Does not implicitly {@link genpilot.common.PaginationResponse.verify|verify} messages.
             * @function encode
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {genpilot.common.IPaginationResponse} message PaginationResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PaginationResponse.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.total != null && Object.hasOwnProperty.call(message, "total"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.total);
                if (message.page != null && Object.hasOwnProperty.call(message, "page"))
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.page);
                if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                    writer.uint32(/* id 3, wireType 0 =*/24).int32(message.pageSize);
                if (message.totalPages != null && Object.hasOwnProperty.call(message, "totalPages"))
                    writer.uint32(/* id 4, wireType 0 =*/32).int32(message.totalPages);
                return writer;
            };

            /**
             * Encodes the specified PaginationResponse message, length delimited. Does not implicitly {@link genpilot.common.PaginationResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {genpilot.common.IPaginationResponse} message PaginationResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PaginationResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a PaginationResponse message from the specified reader or buffer.
             * @function decode
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {genpilot.common.PaginationResponse} PaginationResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PaginationResponse.decode = function decode(reader, length, error) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.genpilot.common.PaginationResponse();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.total = reader.int32();
                            break;
                        }
                    case 2: {
                            message.page = reader.int32();
                            break;
                        }
                    case 3: {
                            message.pageSize = reader.int32();
                            break;
                        }
                    case 4: {
                            message.totalPages = reader.int32();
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
             * Decodes a PaginationResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {genpilot.common.PaginationResponse} PaginationResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PaginationResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a PaginationResponse message.
             * @function verify
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PaginationResponse.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.total != null && message.hasOwnProperty("total"))
                    if (!$util.isInteger(message.total))
                        return "total: integer expected";
                if (message.page != null && message.hasOwnProperty("page"))
                    if (!$util.isInteger(message.page))
                        return "page: integer expected";
                if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                    if (!$util.isInteger(message.pageSize))
                        return "pageSize: integer expected";
                if (message.totalPages != null && message.hasOwnProperty("totalPages"))
                    if (!$util.isInteger(message.totalPages))
                        return "totalPages: integer expected";
                return null;
            };

            /**
             * Creates a PaginationResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {genpilot.common.PaginationResponse} PaginationResponse
             */
            PaginationResponse.fromObject = function fromObject(object) {
                if (object instanceof $root.genpilot.common.PaginationResponse)
                    return object;
                var message = new $root.genpilot.common.PaginationResponse();
                if (object.total != null)
                    message.total = object.total | 0;
                if (object.page != null)
                    message.page = object.page | 0;
                if (object.pageSize != null)
                    message.pageSize = object.pageSize | 0;
                if (object.totalPages != null)
                    message.totalPages = object.totalPages | 0;
                return message;
            };

            /**
             * Creates a plain object from a PaginationResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {genpilot.common.PaginationResponse} message PaginationResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PaginationResponse.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.total = 0;
                    object.page = 0;
                    object.pageSize = 0;
                    object.totalPages = 0;
                }
                if (message.total != null && message.hasOwnProperty("total"))
                    object.total = message.total;
                if (message.page != null && message.hasOwnProperty("page"))
                    object.page = message.page;
                if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                    object.pageSize = message.pageSize;
                if (message.totalPages != null && message.hasOwnProperty("totalPages"))
                    object.totalPages = message.totalPages;
                return object;
            };

            /**
             * Converts this PaginationResponse to JSON.
             * @function toJSON
             * @memberof genpilot.common.PaginationResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PaginationResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for PaginationResponse
             * @function getTypeUrl
             * @memberof genpilot.common.PaginationResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            PaginationResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/genpilot.common.PaginationResponse";
            };

            return PaginationResponse;
        })();

        return common;
    })();

    return genpilot;
})();

module.exports = $root;
