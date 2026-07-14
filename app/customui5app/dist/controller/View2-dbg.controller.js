sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("customui5app.controller.View2", {
        onInit() {

            this.getOwnerComponent().getRouter().getRoute("RouteView2").attachPatternMatched(this._onObjectMatched, this);
        },
        _onObjectMatched: function(oEvent) {
            var sBookId = oEvent.getParameter("arguments").ID;
             var sPath = `/BooksSet(ID=${sBookId})`;
            // Do something with the book ID
            this.getView().bindElement({
                path: sPath,
                parameter:{
                    $expand: "chapters"
                }
            });
        }

    });
});