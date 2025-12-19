const express = require("express");
const { connect } = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express")

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database connection
async function connectToDB() {
    try {
        await connect(process.env.MONGO_URL);
        console.log("MongoDB is connected!");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
}
connectToDB();

// Routers
const { stuff } = require("./routes/stuffRout");
const { role } = require("./routes/roleRout");
const { all } = require("./routes/stuff_roleRout");
const { stage } = require("./routes/stageRout");
const { branch } = require("./routes/branchRout");
const { group } = require("./routes/groupRout");
const { grostf } = require("./routes/group_stuff.Rout");
const { lesson } = require("./routes/lesson.Rout");
const { list } = require("./routes/lid_statusRout");
const { reason } = require("./routes/reason_lidRout");
const { lid } = require("./routes/lidRout");
const { stood } = require("./routes/studentsRout");
const { stoup } = require("./routes/student_groupRout");
const { stuson } = require("./routes/student_lessonRout");
const { payme } = require("./routes/paymentRout");

app.use("/stuff", stuff);
app.use("/role", role);
app.use("/all", all);
app.use("/stage", stage);
app.use("/branch", branch);
app.use("/group", group);
app.use("/grostf", grostf);
app.use("/lesson", lesson);
app.use("/list", list);
app.use("/reason", reason);
app.use("/lid", lid);
app.use("/stood", stood);
app.use("/stoup", stoup);
app.use("/stuson", stuson);
app.use("/payme", payme);

const swaggerOptions = {
    swaggerDefinition: {
        openapi: "3.0.0",
        info: {
            title: "Express API with Swagger",
            version: "1.0.0",
            description: "API documentation using Swagger",
        },
        servers: [
            {
                url: "http://localhost:3000",
            },
        ],
    },
    apis: ["./routes/*js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});