</Markdown>

# User Management Test Scenarios

## System User List Display
|SC ID| Scenarios |
|---|---|
|ADMIN_SC_001| Verify system user records are displayed correctly|


## Search System User
|SC ID| Scenarios |
|---|---|
|ADMIN_SC_002| Verify admin can search system user record with valid filters|
|ADMIN_SC_003| Verify admin can search system user record with combined search filters|
|ADMIN_SC_004| Verify admin can search system user record with invalid filters|
|ADMIN_SC_005| Verify Reset button clears all search filters|

---

## Add System User
|SC ID| Scenarios |
|---|---|
|ADMIN_SC_006| Verify Admin can add a new system user record with valid required fields|
|ADMIN_SC_007| Verify Admin cannot add a new system user record with invalid required fields|
|ADMIN_SC_008| Verify password setting strength validation|
|ADMIN_SC_009| Verify password confirmation validation|
|ADMIN_SC_010| Verify add system user record can be canceled|

## Update System User
|SC ID| Scenarios |
|---|---|
|ADMIN_SC_011| Verify Admin can update an existing system user record with valid required fields|
|ADMIN_SC_012| Verify Admin cannot update an existing system user record with invalid required fields|
|ADMIN_SC_013| Verify password setting strength validation|
|ADMIN_SC_014| Verify password confirmation validation|
|ADMIN_SC_015| Verify updating system user record can be canceled|

## Delete System User
|SC ID| Scenarios |
|---|---|
|ADMIN_SC_016| Verify a warning message is displayed before deleting a system user record|
|ADMIN_SC_017| Verify a system user record can be deleted|
|ADMIN_SC_018| Verify deleting a system user record can be canceled|
|ADMIN_SC_019| Verify Admin cannot delete their own record|

## Access control
|ADMIN_SC_020| Verify ESS cannot access this module|