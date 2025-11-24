import * as $protobuf from "protobufjs";
import Long = require("long");
/** Properties of a UserDBInfo. */
export interface IUserDBInfo {

    /** UserDBInfo userId */
    userId?: (number|Long|null);

    /** UserDBInfo baseInfo */
    baseInfo?: (IUserBaseInfo|null);
}

/** Represents a UserDBInfo. */
export class UserDBInfo implements IUserDBInfo {

    /**
     * Constructs a new UserDBInfo.
     * @param [properties] Properties to set
     */
    constructor(properties?: IUserDBInfo);

    /** UserDBInfo userId. */
    public userId: (number|Long);

    /** UserDBInfo baseInfo. */
    public baseInfo?: (IUserBaseInfo|null);

    /**
     * Creates a new UserDBInfo instance using the specified properties.
     * @param [properties] Properties to set
     * @returns UserDBInfo instance
     */
    public static create(properties?: IUserDBInfo): UserDBInfo;

    /**
     * Encodes the specified UserDBInfo message. Does not implicitly {@link UserDBInfo.verify|verify} messages.
     * @param message UserDBInfo message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IUserDBInfo, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified UserDBInfo message, length delimited. Does not implicitly {@link UserDBInfo.verify|verify} messages.
     * @param message UserDBInfo message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IUserDBInfo, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a UserDBInfo message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns UserDBInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): UserDBInfo;

    /**
     * Decodes a UserDBInfo message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns UserDBInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): UserDBInfo;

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
    public static fromObject(object: { [k: string]: any }): UserDBInfo;

    /**
     * Creates a plain object from a UserDBInfo message. Also converts values to other types if specified.
     * @param message UserDBInfo
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: UserDBInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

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
export interface IUserBaseInfo {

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
export class UserBaseInfo implements IUserBaseInfo {

    /**
     * Constructs a new UserBaseInfo.
     * @param [properties] Properties to set
     */
    constructor(properties?: IUserBaseInfo);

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
    public static create(properties?: IUserBaseInfo): UserBaseInfo;

    /**
     * Encodes the specified UserBaseInfo message. Does not implicitly {@link UserBaseInfo.verify|verify} messages.
     * @param message UserBaseInfo message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IUserBaseInfo, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified UserBaseInfo message, length delimited. Does not implicitly {@link UserBaseInfo.verify|verify} messages.
     * @param message UserBaseInfo message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IUserBaseInfo, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a UserBaseInfo message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns UserBaseInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): UserBaseInfo;

    /**
     * Decodes a UserBaseInfo message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns UserBaseInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): UserBaseInfo;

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
    public static fromObject(object: { [k: string]: any }): UserBaseInfo;

    /**
     * Creates a plain object from a UserBaseInfo message. Also converts values to other types if specified.
     * @param message UserBaseInfo
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: UserBaseInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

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

/** Properties of a LoginReq. */
export interface ILoginReq {

    /** LoginReq userId */
    userId?: (number|Long|null);
}

/** Represents a LoginReq. */
export class LoginReq implements ILoginReq {

    /**
     * Constructs a new LoginReq.
     * @param [properties] Properties to set
     */
    constructor(properties?: ILoginReq);

    /** LoginReq userId. */
    public userId: (number|Long);

    /**
     * Creates a new LoginReq instance using the specified properties.
     * @param [properties] Properties to set
     * @returns LoginReq instance
     */
    public static create(properties?: ILoginReq): LoginReq;

    /**
     * Encodes the specified LoginReq message. Does not implicitly {@link LoginReq.verify|verify} messages.
     * @param message LoginReq message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: ILoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified LoginReq message, length delimited. Does not implicitly {@link LoginReq.verify|verify} messages.
     * @param message LoginReq message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: ILoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a LoginReq message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns LoginReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): LoginReq;

    /**
     * Decodes a LoginReq message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns LoginReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): LoginReq;

    /**
     * Verifies a LoginReq message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a LoginReq message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns LoginReq
     */
    public static fromObject(object: { [k: string]: any }): LoginReq;

    /**
     * Creates a plain object from a LoginReq message. Also converts values to other types if specified.
     * @param message LoginReq
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: LoginReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this LoginReq to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for LoginReq
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}

/** Properties of a LoginRsp. */
export interface ILoginRsp {

    /** LoginRsp ret */
    ret?: (number|null);
}

/** Represents a LoginRsp. */
export class LoginRsp implements ILoginRsp {

    /**
     * Constructs a new LoginRsp.
     * @param [properties] Properties to set
     */
    constructor(properties?: ILoginRsp);

    /** LoginRsp ret. */
    public ret: number;

    /**
     * Creates a new LoginRsp instance using the specified properties.
     * @param [properties] Properties to set
     * @returns LoginRsp instance
     */
    public static create(properties?: ILoginRsp): LoginRsp;

    /**
     * Encodes the specified LoginRsp message. Does not implicitly {@link LoginRsp.verify|verify} messages.
     * @param message LoginRsp message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: ILoginRsp, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified LoginRsp message, length delimited. Does not implicitly {@link LoginRsp.verify|verify} messages.
     * @param message LoginRsp message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: ILoginRsp, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a LoginRsp message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns LoginRsp
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): LoginRsp;

    /**
     * Decodes a LoginRsp message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns LoginRsp
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): LoginRsp;

    /**
     * Verifies a LoginRsp message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a LoginRsp message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns LoginRsp
     */
    public static fromObject(object: { [k: string]: any }): LoginRsp;

    /**
     * Creates a plain object from a LoginRsp message. Also converts values to other types if specified.
     * @param message LoginRsp
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: LoginRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this LoginRsp to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for LoginRsp
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}
