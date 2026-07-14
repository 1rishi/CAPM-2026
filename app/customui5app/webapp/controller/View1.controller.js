sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("customui5app.controller.View1", {
        onInit() {
            var oModel = this.getOwnerComponent().getModel();
            this.getView().setModel(oModel, "oModel");

            var oTable = this.getView().byId("tableId");
            var oBinding = oTable.getBinding("items");

            // var aFilter = [
            //     new sap.ui.model.Filter("price", sap.ui.model.FilterOperator.LT, 300)
            // ];
            // oBinding.filter(aFilter);

            var aSorter = [
                new sap.ui.model.Sorter("price", false)
            ];
            oBinding.sort(aSorter);
        },
        _showChapters: async function (oEvent) {
            var oModel = this.getView().getModel("oModel");
            var oSelectedItem = oEvent.getParameter("listItem");
            var oContext = oSelectedItem.getBindingContext("oModel");
            if (!oContext) return;
            var sBookId = oContext.getProperty("ID");
            var sPath = `/BooksSet(ID=${sBookId})`;
            var oCtxBinding = oModel.bindContext(sPath, null, {
                $expand: "chapters"
            });

            var oObj = await oCtxBinding.requestObject();
            var aChapters = (oObj && oObj.chapters ? oObj.chapters : []);

            var oChaptersModel = new sap.ui.model.json.JSONModel();
            oChaptersModel.setData(aChapters);
            this.getView().setModel(oChaptersModel, "chaptersModel");
        },
        _onUpdatePrice: async function (oEvent) {
            var oTable = this.getView().byId("tableId");
            var oSelectedItem = oTable.getSelectedItem();
            if (!oSelectedItem) {
                sap.m.MessageToast.show("Please select a record to update.");
                return;
            }
            var oContext = oSelectedItem.getBindingContext("oModel");
            const oAction = this.getView().getModel("oModel").bindContext(`MyService.setPrice(...)`, oContext);
            try {
                await oAction.execute();
                MessageBox.success("Price updated successfully.");
                await oTable.getBinding("items").refresh();
            } catch (error) {
                MessageBox.error("Error updating price: " + error.message);
            }
        },

        _onItemPress: function (oEvent) {
            this.getOwnerComponent().getRouter().navTo("RouteView2", {
                ID: oEvent.getSource().getBindingContext("oModel").getProperty("ID")
            });
        },
        _onCreateNewRecord: async function (oEvent) {
            var oModel = this.getView().getModel("oModel");
            var sGroupId = "BooksTestGroup";
            var oNewEntry = {
                "title": "New Book",
                "author": "New Author",
                "price": 100,
                "publishedDate": "2024-04-01T10:30:00Z",
                "gender": "F",
                "ageGroup": "Adults"
            };
            var oTable = this.getView().byId("tableId");
            var oBinding = oTable.getBinding("items");
            oBinding.create(oNewEntry);
            await oModel.submitChanges(sGroupId);

        },
        _onUpdateExistingRecord: function (oEvent) {
            var oModel = this.getView().getModel("oModel");
            var sGroupId = "BooksTestGroup";
            var oTable = this.getView().byId("tableId");
            var oSelectedItem = oTable.getSelectedItem();
            if (!oSelectedItem) {
                sap.m.MessageToast.show("Please select a record to update.");
                return;
            }
            var oContext = oSelectedItem.getBindingContext("oModel");
            oContext.setProperty("title", "Updated Book Title");
            oContext.setProperty("price", 150);
            oModel.submitChanges(sGroupId);

        },

        _onDeleteExistingRecord: async function (oEvent) {

            var oTable = this.getView().byId("tableId");
            var oSelectedItem = oTable.getSelectedItem();
            if (!oSelectedItem) {
                sap.m.MessageToast.show("Select a book first");
                return;
            }
            var octx = oSelectedItem.getBindingContext("oModel");
            var oModel = this.getView().getModel("oModel");
            MessageBox.confirm("Delete this book?", {
                actions: [sap.m.MessageBox.Action.DELETE, sap.m.MessageBox.Action.CANCEL], emphasizedAction: sap.m.MessageBox.Action.DELETE,
                onClose: async (sAction) => {
                    if (sAction !== sap.m.MessageBox.Action.DELETE) return;
                    try {
                        await octx.delete("BooksTestGroup");
                        await oModel.submitBatch("BooksTestGroup");
                        sap.m.MessageToast.show("Deleted");
                        await oTable.getBinding("items").refresh();
                    } catch (error) {
                        sap.m.MessageToast.show("Error deleting book: " + error.message);
                    }
                }
            });
        }

    });
});