"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var app = (0, express_1)();
var port = 3000;
app.get('/', function (req, res) {
    var message = 'Hello World!';
    res.send(message);
});
app.listen(port, function () {
    console.log("Example app listening on port ".concat(port));
});
