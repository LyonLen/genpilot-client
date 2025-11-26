export interface Library {
    [key:string]: any,
    title: string,
    doc_hash: string,
}

export interface LibraryDb {
    [key:string]: any,
    title: string,
}

export interface FileProps {
    [key:string]: any,
    status: 1|2|3|4|5,//1待上传，2，上传中，3.上传成功，4成功 5失败
    progress: number,
    uploadType: 1|2,//1上传，2解析
}

