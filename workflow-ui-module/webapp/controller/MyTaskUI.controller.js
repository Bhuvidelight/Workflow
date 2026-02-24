sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("LoansManagement1.workflowuimodule.controller.MyTaskUI", {

        onInit: function () {

            // ✅ Dummy attachment to force UI rendering
            var oModel = new JSONModel({
                files: [
                    {
                        fileName: "sample.pdf"
                    }
                ]
            });

            this.getView().setModel(oModel, "attachmentModel");
        }

    });
});
