sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
  ], (Controller,MessageBox) => {
    "use strict";
    var hotelData;
  
    return Controller.extend("hotelbooking.controller.createBooking", {
        onInit() {
            this.getOwnerComponent().getRouter().getRoute("RouteCreateBooking").attachPatternMatched(this.handleRouteMatched,this);
        },
        handleRouteMatched:function(oEvent){
            hotelData={
                hotelID:oEvent.getParameter("arguments").HotelId,
                hotelName: oEvent.getParameter("arguments").HotelName,
                Price: oEvent.getParameter("arguments").price,
            }
            const hotelDetailsModel= new sap.ui.model.json.JSONModel(hotelData)
            this.getView().setModel(hotelDetailsModel,"hotelDetailsModel")
            
        },
        onAddGuestName: function () {
            const oVBox = this.byId("guestNameContainer");
        
            const oNewHBox = new sap.m.HBox({
                items: [
                    new sap.m.Input({
                        placeholder: "Enter guest name",
                        width: "300px"
                    }),
                    new sap.m.Button({
                        icon: "sap-icon://delete",
                        width: "30px",
                        type: "Transparent",
                        press: function (oEvent) {
                            const oHBox = oEvent.getSource().getParent();
                            oVBox.removeItem(oHBox);
                            this.byId("inpGuests").setValue(oVBox.getItems().length);
                        }.bind(this)
                    })
                ]
            });
            oVBox.addItem(oNewHBox);
            this.byId("inpGuests").setValue(oVBox.getItems().length);
        },
        onCreateBooking: function () {
            const oView = this.getView();
            const oVBox = this.byId("guestNameContainer");
            const aGuests = oVBox.getItems().map(oHBox => {
                return {
                    name: oHBox.getItems()[0].getValue(),
                    email: oView.byId("inpEmail").getValue(),
                    phone: oView.byId("inpPhone").getValue()
                };
            });

            function formatDateToISO(date) {
                return date.toISOString().split("T")[0]; 
            }
            const checkInDate = formatDateToISO(this.byId("dpCheckIn").getDateValue());
            const checkOutDate = formatDateToISO(this.byId("dpCheckOut").getDateValue());
            const InDate = this.byId("dpCheckIn").getDateValue();
            const OutDate= this.byId("dpCheckOut").getDateValue();
            const roomsBooked = parseInt(oView.byId("inpRooms").getValue(), 10);
            const nights = (OutDate - InDate) / (1000 * 60 * 60 * 24);
            const totalAmount = parseFloat(hotelData.Price) * nights * roomsBooked;
            console.log("total",);

            const oPayload = {
                hotelID_hotelID: hotelData.hotelID,
                checkInDate: checkInDate,
                checkOutDate: checkOutDate,
                numberOfGuests: aGuests.length,
                roomsBooked: roomsBooked,
                totalAmount: totalAmount,
                toGuests: aGuests
            };

            console.log(oPayload);

            const oModel = this.getView().getModel();
            let oBindList = oModel.bindList("/Bookings") 
            oBindList.create(oPayload);

            oBindList.attachCreateCompleted((oEvent) => {
                const Success = oEvent.getParameter("success");
                if (Success) {
                  MessageBox.success("Booking Created Successfully!");
                } else {
                  const oError = oEvent.getParameter("error");
                  MessageBox.error("Failed to create booking.");
                  console.error("Create error:", oError);
                }
              });
        },
    });
  });