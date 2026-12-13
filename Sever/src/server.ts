import ironTracker from "./app";

const port = 3000;

ironTracker.listen(port, () =>{
    console.log(`Server is running on port ${port}`);
})
