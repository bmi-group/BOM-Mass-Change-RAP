Folder: /BOM_Mass_Changes_RAP

Status: Development complete.

Current State: Authorization Team created new role ZC-CHG-MDM-XXX-BOMASS_UPLD-GLB . Project moved to BU4 for UAT.

Technical Details: This is a RESTful ABAP Programming (RAP) project. Includes CDS Views, Behavior Definitions,Data Definitions and Service Bindings.

Project can also be located in SAP BD4 300/310. (type SE80 transaction (repository browser) then select Package enter "ZBMU" , this will display all the files of the package , code library , behaviour definiton etc. ) This package is linked to the Workbench transport BD4K977855. Transport is released in BD4 and ready to be moved to the next enviroment for UAT. Under the Transport there is package development and Forio catalog .

Authorisation team have created a role ZC-CHG-MDM-XXX-BOMASS_UPLD-GLB which has assigned access to Fiori catalog and other other authorisation objects (C_STUE_WRK, ACTVT 01 and 02) are defined in "METHOD get_global_authorizations" under zbmu_cl_bp_xl_user class.

Next Steps: BU4 for user acceptance testing (UAT). Project transports moved with charm id 6000016278 , last changes were moved with transport BD4K978314. 

Additionally:

I have included frontend package folder zbmu_bom_upload_visual_studio_package

This contains the complete Visual Studio Code project for the SAP Fiori frontend.

What is included:

The webapp/ directory containing the core UI5 application logic and views.

Project configuration files (package.json, ui5.yaml, etc.).

Note for the next developer if needed to deploy this app once again: The heavy node_modules folder was intentionally excluded to keep the file size small. To run or modify this project, download the files, open the folder in your terminal, and run the following commands:

npm install (This will restore all required dependencies)

npm start (To test the app locally)

npm run build (To generate the dist folder for manual deployment to SAP)
