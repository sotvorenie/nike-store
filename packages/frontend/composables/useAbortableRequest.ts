import {onBeforeUnmount} from "vue";

import {abortableRequest} from "@nike/frontend/utils/abortableRequest";

export const useAbortableRequest = () => {
    const req = abortableRequest()
    onBeforeUnmount(req.abort)
    return req
}