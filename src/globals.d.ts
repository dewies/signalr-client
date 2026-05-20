declare namespace NodeJS {
    type Timer = any;
}

declare function setTimeout(handler: any, timeout?: any, ...args: any[]): any;
declare function clearTimeout(handle?: any): void;
