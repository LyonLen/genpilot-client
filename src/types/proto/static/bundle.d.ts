import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace genpilot. */
export namespace genpilot {

    /** Namespace common. */
    namespace common {

        /** Properties of a User. */
        interface IUser {

            /** User id */
            id?: (string|null);

            /** User username */
            username?: (string|null);

            /** User email */
            email?: (string|null);

            /** User avatar */
            avatar?: (string|null);

            /** User role */
            role?: (string|null);

            /** User preferences */
            preferences?: (genpilot.common.User.IPreferences|null);
        }

        /** Represents a User. */
        class User implements IUser {

            /**
             * Constructs a new User.
             * @param [properties] Properties to set
             */
            constructor(properties?: genpilot.common.IUser);

            /** User id. */
            public id: string;

            /** User username. */
            public username: string;

            /** User email. */
            public email: string;

            /** User avatar. */
            public avatar?: (string|null);

            /** User role. */
            public role: string;

            /** User preferences. */
            public preferences?: (genpilot.common.User.IPreferences|null);

            /** User _avatar. */
            public _avatar?: "avatar";

            /** User _preferences. */
            public _preferences?: "preferences";

            /**
             * Creates a new User instance using the specified properties.
             * @param [properties] Properties to set
             * @returns User instance
             */
            public static create(properties?: genpilot.common.IUser): genpilot.common.User;

            /**
             * Encodes the specified User message. Does not implicitly {@link genpilot.common.User.verify|verify} messages.
             * @param message User message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: genpilot.common.IUser, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified User message, length delimited. Does not implicitly {@link genpilot.common.User.verify|verify} messages.
             * @param message User message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: genpilot.common.IUser, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a User message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.common.User;

            /**
             * Decodes a User message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.common.User;

            /**
             * Verifies a User message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a User message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns User
             */
            public static fromObject(object: { [k: string]: any }): genpilot.common.User;

            /**
             * Creates a plain object from a User message. Also converts values to other types if specified.
             * @param message User
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: genpilot.common.User, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this User to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for User
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace User {

            /** Properties of a Preferences. */
            interface IPreferences {

                /** Preferences darkMode */
                darkMode?: (boolean|null);

                /** Preferences language */
                language?: (string|null);

                /** Preferences notifications */
                notifications?: (boolean|null);
            }

            /** Represents a Preferences. */
            class Preferences implements IPreferences {

                /**
                 * Constructs a new Preferences.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: genpilot.common.User.IPreferences);

                /** Preferences darkMode. */
                public darkMode: boolean;

                /** Preferences language. */
                public language: string;

                /** Preferences notifications. */
                public notifications: boolean;

                /**
                 * Creates a new Preferences instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Preferences instance
                 */
                public static create(properties?: genpilot.common.User.IPreferences): genpilot.common.User.Preferences;

                /**
                 * Encodes the specified Preferences message. Does not implicitly {@link genpilot.common.User.Preferences.verify|verify} messages.
                 * @param message Preferences message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: genpilot.common.User.IPreferences, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Preferences message, length delimited. Does not implicitly {@link genpilot.common.User.Preferences.verify|verify} messages.
                 * @param message Preferences message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: genpilot.common.User.IPreferences, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Preferences message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Preferences
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.common.User.Preferences;

                /**
                 * Decodes a Preferences message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Preferences
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.common.User.Preferences;

                /**
                 * Verifies a Preferences message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Preferences message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Preferences
                 */
                public static fromObject(object: { [k: string]: any }): genpilot.common.User.Preferences;

                /**
                 * Creates a plain object from a Preferences message. Also converts values to other types if specified.
                 * @param message Preferences
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: genpilot.common.User.Preferences, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Preferences to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Preferences
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a Session. */
        interface ISession {

            /** Session id */
            id?: (string|null);

            /** Session title */
            title?: (string|null);

            /** Session createdAt */
            createdAt?: (string|null);

            /** Session updatedAt */
            updatedAt?: (string|null);

            /** Session messageCount */
            messageCount?: (number|null);
        }

        /** Represents a Session. */
        class Session implements ISession {

            /**
             * Constructs a new Session.
             * @param [properties] Properties to set
             */
            constructor(properties?: genpilot.common.ISession);

            /** Session id. */
            public id: string;

            /** Session title. */
            public title: string;

            /** Session createdAt. */
            public createdAt: string;

            /** Session updatedAt. */
            public updatedAt: string;

            /** Session messageCount. */
            public messageCount: number;

            /**
             * Creates a new Session instance using the specified properties.
             * @param [properties] Properties to set
             * @returns Session instance
             */
            public static create(properties?: genpilot.common.ISession): genpilot.common.Session;

            /**
             * Encodes the specified Session message. Does not implicitly {@link genpilot.common.Session.verify|verify} messages.
             * @param message Session message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: genpilot.common.ISession, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified Session message, length delimited. Does not implicitly {@link genpilot.common.Session.verify|verify} messages.
             * @param message Session message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: genpilot.common.ISession, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a Session message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns Session
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.common.Session;

            /**
             * Decodes a Session message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns Session
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.common.Session;

            /**
             * Verifies a Session message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a Session message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns Session
             */
            public static fromObject(object: { [k: string]: any }): genpilot.common.Session;

            /**
             * Creates a plain object from a Session message. Also converts values to other types if specified.
             * @param message Session
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: genpilot.common.Session, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this Session to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for Session
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an ArticleItem. */
        interface IArticleItem {

            /** ArticleItem stringId */
            stringId?: (string|null);

            /** ArticleItem intId */
            intId?: (number|null);

            /** ArticleItem title */
            title?: (string|null);

            /** ArticleItem authors */
            authors?: (string[]|null);

            /** ArticleItem abstract */
            abstract?: (string|null);

            /** ArticleItem publishDate */
            publishDate?: (string|null);

            /** ArticleItem journal */
            journal?: (string|null);

            /** ArticleItem publisher */
            publisher?: (string|null);

            /** ArticleItem type */
            type?: (string|null);

            /** ArticleItem citations */
            citations?: (number|null);

            /** ArticleItem isFavorite */
            isFavorite?: (boolean|null);

            /** ArticleItem doi */
            doi?: (string|null);

            /** ArticleItem keywords */
            keywords?: (string[]|null);

            /** ArticleItem imageUrlBool */
            imageUrlBool?: (boolean|null);

            /** ArticleItem imageUrlString */
            imageUrlString?: (string|null);

            /** ArticleItem isOa */
            isOa?: (boolean|null);
        }

        /** Represents an ArticleItem. */
        class ArticleItem implements IArticleItem {

            /**
             * Constructs a new ArticleItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: genpilot.common.IArticleItem);

            /** ArticleItem stringId. */
            public stringId?: (string|null);

            /** ArticleItem intId. */
            public intId?: (number|null);

            /** ArticleItem title. */
            public title: string;

            /** ArticleItem authors. */
            public authors: string[];

            /** ArticleItem abstract. */
            public abstract: string;

            /** ArticleItem publishDate. */
            public publishDate: string;

            /** ArticleItem journal. */
            public journal?: (string|null);

            /** ArticleItem publisher. */
            public publisher?: (string|null);

            /** ArticleItem type. */
            public type: string;

            /** ArticleItem citations. */
            public citations: number;

            /** ArticleItem isFavorite. */
            public isFavorite: boolean;

            /** ArticleItem doi. */
            public doi?: (string|null);

            /** ArticleItem keywords. */
            public keywords: string[];

            /** ArticleItem imageUrlBool. */
            public imageUrlBool?: (boolean|null);

            /** ArticleItem imageUrlString. */
            public imageUrlString?: (string|null);

            /** ArticleItem isOa. */
            public isOa?: (boolean|null);

            /** ArticleItem idOneof. */
            public idOneof?: ("stringId"|"intId");

            /** ArticleItem _journal. */
            public _journal?: "journal";

            /** ArticleItem _publisher. */
            public _publisher?: "publisher";

            /** ArticleItem _doi. */
            public _doi?: "doi";

            /** ArticleItem imageUrlOneof. */
            public imageUrlOneof?: ("imageUrlBool"|"imageUrlString");

            /** ArticleItem _isOa. */
            public _isOa?: "isOa";

            /**
             * Creates a new ArticleItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ArticleItem instance
             */
            public static create(properties?: genpilot.common.IArticleItem): genpilot.common.ArticleItem;

            /**
             * Encodes the specified ArticleItem message. Does not implicitly {@link genpilot.common.ArticleItem.verify|verify} messages.
             * @param message ArticleItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: genpilot.common.IArticleItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ArticleItem message, length delimited. Does not implicitly {@link genpilot.common.ArticleItem.verify|verify} messages.
             * @param message ArticleItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: genpilot.common.IArticleItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an ArticleItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ArticleItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.common.ArticleItem;

            /**
             * Decodes an ArticleItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ArticleItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.common.ArticleItem;

            /**
             * Verifies an ArticleItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an ArticleItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ArticleItem
             */
            public static fromObject(object: { [k: string]: any }): genpilot.common.ArticleItem;

            /**
             * Creates a plain object from an ArticleItem message. Also converts values to other types if specified.
             * @param message ArticleItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: genpilot.common.ArticleItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ArticleItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ArticleItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an ApiResponse. */
        interface IApiResponse {

            /** ApiResponse success */
            success?: (boolean|null);

            /** ApiResponse message */
            message?: (string|null);

            /** ApiResponse code */
            code?: (number|null);
        }

        /** Represents an ApiResponse. */
        class ApiResponse implements IApiResponse {

            /**
             * Constructs a new ApiResponse.
             * @param [properties] Properties to set
             */
            constructor(properties?: genpilot.common.IApiResponse);

            /** ApiResponse success. */
            public success: boolean;

            /** ApiResponse message. */
            public message: string;

            /** ApiResponse code. */
            public code: number;

            /**
             * Creates a new ApiResponse instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ApiResponse instance
             */
            public static create(properties?: genpilot.common.IApiResponse): genpilot.common.ApiResponse;

            /**
             * Encodes the specified ApiResponse message. Does not implicitly {@link genpilot.common.ApiResponse.verify|verify} messages.
             * @param message ApiResponse message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: genpilot.common.IApiResponse, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ApiResponse message, length delimited. Does not implicitly {@link genpilot.common.ApiResponse.verify|verify} messages.
             * @param message ApiResponse message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: genpilot.common.IApiResponse, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an ApiResponse message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ApiResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.common.ApiResponse;

            /**
             * Decodes an ApiResponse message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ApiResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.common.ApiResponse;

            /**
             * Verifies an ApiResponse message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an ApiResponse message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ApiResponse
             */
            public static fromObject(object: { [k: string]: any }): genpilot.common.ApiResponse;

            /**
             * Creates a plain object from an ApiResponse message. Also converts values to other types if specified.
             * @param message ApiResponse
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: genpilot.common.ApiResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ApiResponse to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ApiResponse
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PaginationRequest. */
        interface IPaginationRequest {

            /** PaginationRequest page */
            page?: (number|null);

            /** PaginationRequest pageSize */
            pageSize?: (number|null);
        }

        /** Represents a PaginationRequest. */
        class PaginationRequest implements IPaginationRequest {

            /**
             * Constructs a new PaginationRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: genpilot.common.IPaginationRequest);

            /** PaginationRequest page. */
            public page: number;

            /** PaginationRequest pageSize. */
            public pageSize: number;

            /**
             * Creates a new PaginationRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PaginationRequest instance
             */
            public static create(properties?: genpilot.common.IPaginationRequest): genpilot.common.PaginationRequest;

            /**
             * Encodes the specified PaginationRequest message. Does not implicitly {@link genpilot.common.PaginationRequest.verify|verify} messages.
             * @param message PaginationRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: genpilot.common.IPaginationRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PaginationRequest message, length delimited. Does not implicitly {@link genpilot.common.PaginationRequest.verify|verify} messages.
             * @param message PaginationRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: genpilot.common.IPaginationRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PaginationRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PaginationRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.common.PaginationRequest;

            /**
             * Decodes a PaginationRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PaginationRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.common.PaginationRequest;

            /**
             * Verifies a PaginationRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PaginationRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PaginationRequest
             */
            public static fromObject(object: { [k: string]: any }): genpilot.common.PaginationRequest;

            /**
             * Creates a plain object from a PaginationRequest message. Also converts values to other types if specified.
             * @param message PaginationRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: genpilot.common.PaginationRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PaginationRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PaginationRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PaginationResponse. */
        interface IPaginationResponse {

            /** PaginationResponse total */
            total?: (number|null);

            /** PaginationResponse page */
            page?: (number|null);

            /** PaginationResponse pageSize */
            pageSize?: (number|null);

            /** PaginationResponse totalPages */
            totalPages?: (number|null);
        }

        /** Represents a PaginationResponse. */
        class PaginationResponse implements IPaginationResponse {

            /**
             * Constructs a new PaginationResponse.
             * @param [properties] Properties to set
             */
            constructor(properties?: genpilot.common.IPaginationResponse);

            /** PaginationResponse total. */
            public total: number;

            /** PaginationResponse page. */
            public page: number;

            /** PaginationResponse pageSize. */
            public pageSize: number;

            /** PaginationResponse totalPages. */
            public totalPages: number;

            /**
             * Creates a new PaginationResponse instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PaginationResponse instance
             */
            public static create(properties?: genpilot.common.IPaginationResponse): genpilot.common.PaginationResponse;

            /**
             * Encodes the specified PaginationResponse message. Does not implicitly {@link genpilot.common.PaginationResponse.verify|verify} messages.
             * @param message PaginationResponse message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: genpilot.common.IPaginationResponse, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PaginationResponse message, length delimited. Does not implicitly {@link genpilot.common.PaginationResponse.verify|verify} messages.
             * @param message PaginationResponse message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: genpilot.common.IPaginationResponse, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PaginationResponse message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PaginationResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.common.PaginationResponse;

            /**
             * Decodes a PaginationResponse message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PaginationResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.common.PaginationResponse;

            /**
             * Verifies a PaginationResponse message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PaginationResponse message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PaginationResponse
             */
            public static fromObject(object: { [k: string]: any }): genpilot.common.PaginationResponse;

            /**
             * Creates a plain object from a PaginationResponse message. Also converts values to other types if specified.
             * @param message PaginationResponse
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: genpilot.common.PaginationResponse, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PaginationResponse to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PaginationResponse
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }
}
