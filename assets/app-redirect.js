"use strict";

const destination = document.getElementById("app-destination");
const target = new URL(destination.href);
if (target.protocol !== "file:") target.pathname = target.pathname.replace(/index\.html$/, "");
target.search = window.location.search;
target.hash = window.location.hash;
destination.href = target.href;
window.location.replace(target.href);
