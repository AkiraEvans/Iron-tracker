import ironTracker from "./app.js";
import { ironTrackerPort } from "./config/env.js";

const port = ironTrackerPort || "3000";

ironTracker.listen(port, () =>{
    console.log(`Server is running on port ${port}`);
})
