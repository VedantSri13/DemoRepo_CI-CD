sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("hotelbooking.controller.Tiles", {
        onInit() {
            const oView = this.getView();
            const oODataModel = this.getOwnerComponent().getModel(); 
            const oJSON = new JSONModel();
            oView.setModel(oJSON, "viewModel");
            const oBinding = oODataModel.bindList("/Hotels");
        
            oBinding.requestContexts().then(function (aContexts) {
                const aHotels = aContexts.map(ctx => ctx.getObject());
                oJSON.setProperty("/Hotels", aHotels);
                oJSON.setProperty("/hotelCount", aHotels.length); 
            }).catch(function (err) {
                console.error("Failed to load Hotels", err);
            });
        },
        onNavToHotels:function(){
          const hotel = this.getOwnerComponent().getRouter();
          hotel.navTo("RoutehotelDetails");
        },
        getHotelsCount:function(aHotels){
            if (!aHotels || !Array.isArray(aHotels)) {
                return "0";
            }
            console.log("hotels",aHotels);
            
            return aHotels.length.toString();
        }
    });
});