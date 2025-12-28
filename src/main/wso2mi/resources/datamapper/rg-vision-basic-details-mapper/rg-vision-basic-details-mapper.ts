import * as dmUtils from "./dm-utils";
declare var DM_PROPERTIES: any;

/*
 * title : "root",
 * inputType : "JSON",
 */
interface Root {
    status: string;
    data: {
        code: string;
        name: string;
        metadata: {
            description: string;
            primary_contact_person: string;
            maintainer: string;
            page: string;
            website: string;
        };
        taxonomy: string;
    };
}

/*
* title : "root",
* outputType : "JSON",
*/
interface OutputRoot {
    status: string
    data: {
        name: string
        metadata: {
            description: string
            primary_contact_person: string
            maintainer: string
            page: string
            website: string
        }
    }
}



/**
 * functionName : map_S_root_S_root
 * inputVariable : inputroot
*/
export function mapFunction(input: Root): OutputRoot {
    return {
        status: input.status,
        data: {
            name: input.data.name,
            metadata: input.data.metadata
        }
    }
}

