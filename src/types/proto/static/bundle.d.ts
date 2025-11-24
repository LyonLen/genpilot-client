import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace genpilot. */
export namespace genpilot {

    /** Properties of a UserDBInfo. */
    interface IUserDBInfo {

        /** UserDBInfo userId */
        userId?: (number|Long|null);

        /** UserDBInfo baseInfo */
        baseInfo?: (genpilot.IUserBaseInfo|null);
    }

    /** Represents a UserDBInfo. */
    class UserDBInfo implements IUserDBInfo {

        /**
         * Constructs a new UserDBInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: genpilot.IUserDBInfo);

        /** UserDBInfo userId. */
        public userId: (number|Long);

        /** UserDBInfo baseInfo. */
        public baseInfo?: (genpilot.IUserBaseInfo|null);

        /**
         * Creates a new UserDBInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserDBInfo instance
         */
        public static create(properties?: genpilot.IUserDBInfo): genpilot.UserDBInfo;

        /**
         * Encodes the specified UserDBInfo message. Does not implicitly {@link genpilot.UserDBInfo.verify|verify} messages.
         * @param message UserDBInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: genpilot.IUserDBInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UserDBInfo message, length delimited. Does not implicitly {@link genpilot.UserDBInfo.verify|verify} messages.
         * @param message UserDBInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: genpilot.IUserDBInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserDBInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserDBInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.UserDBInfo;

        /**
         * Decodes a UserDBInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserDBInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.UserDBInfo;

        /**
         * Verifies a UserDBInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UserDBInfo message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UserDBInfo
         */
        public static fromObject(object: { [k: string]: any }): genpilot.UserDBInfo;

        /**
         * Creates a plain object from a UserDBInfo message. Also converts values to other types if specified.
         * @param message UserDBInfo
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: genpilot.UserDBInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UserDBInfo to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for UserDBInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a UserBaseInfo. */
    interface IUserBaseInfo {

        /** UserBaseInfo username */
        username?: (string|null);

        /** UserBaseInfo email */
        email?: (string|null);

        /** UserBaseInfo role */
        role?: (number|null);

        /** UserBaseInfo avatarUrl */
        avatarUrl?: (string|null);
    }

    /** Represents a UserBaseInfo. */
    class UserBaseInfo implements IUserBaseInfo {

        /**
         * Constructs a new UserBaseInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: genpilot.IUserBaseInfo);

        /** UserBaseInfo username. */
        public username: string;

        /** UserBaseInfo email. */
        public email: string;

        /** UserBaseInfo role. */
        public role: number;

        /** UserBaseInfo avatarUrl. */
        public avatarUrl: string;

        /**
         * Creates a new UserBaseInfo instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UserBaseInfo instance
         */
        public static create(properties?: genpilot.IUserBaseInfo): genpilot.UserBaseInfo;

        /**
         * Encodes the specified UserBaseInfo message. Does not implicitly {@link genpilot.UserBaseInfo.verify|verify} messages.
         * @param message UserBaseInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: genpilot.IUserBaseInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UserBaseInfo message, length delimited. Does not implicitly {@link genpilot.UserBaseInfo.verify|verify} messages.
         * @param message UserBaseInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: genpilot.IUserBaseInfo, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserBaseInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UserBaseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): genpilot.UserBaseInfo;

        /**
         * Decodes a UserBaseInfo message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UserBaseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): genpilot.UserBaseInfo;

        /**
         * Verifies a UserBaseInfo message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UserBaseInfo message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UserBaseInfo
         */
        public static fromObject(object: { [k: string]: any }): genpilot.UserBaseInfo;

        /**
         * Creates a plain object from a UserBaseInfo message. Also converts values to other types if specified.
         * @param message UserBaseInfo
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: genpilot.UserBaseInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UserBaseInfo to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for UserBaseInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}
