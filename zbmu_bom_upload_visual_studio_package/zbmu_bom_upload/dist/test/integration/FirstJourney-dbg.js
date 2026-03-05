sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheXLHeadList.iSeeThisPage();
            Then.onTheXLHeadList.onTable().iCheckColumns(3, {"EndUser":{"header":"User Id"},"FileStatus":{"header":"File Status"},"Filename":{"header":"Filename"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheXLHeadList.onFilterBar().iExecuteSearch();
            
            Then.onTheXLHeadList.onTable().iCheckRows();

            When.onTheXLHeadList.onTable().iPressRow(0);
            Then.onTheXLHeadObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});