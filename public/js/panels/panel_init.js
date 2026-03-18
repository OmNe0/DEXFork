/**
 * The init panels - simplified single wallet flow
 */
const init_blakout_panel = document.getElementById('id_blackoutdiv');
const init_panel = document.getElementById('id_initpanel'); 
const init_create_seed = document.getElementById('id_createseed_panel');

const id_init_seed = document.getElementById('id_init_seed');
const id_init_keyuses = document.getElementById('id_init_keyuses');
const id_init_password = document.getElementById('id_init_password');

function showInitPanel() {
    init_blakout_panel.style.display = "block";
    init_panel.style.display = "block";
    init_create_seed.style.display = "none";
}

function hideInitPanel() {
    init_blakout_panel.style.display = "none";
    init_panel.style.display = "none";
    init_create_seed.style.display = "none";
}

function hideCreateSeedPanel() {
    init_blakout_panel.style.display = "none";
    init_create_seed.style.display = "none";
}

function init_continueseed() {
    var seed = id_init_seed.value.trim();
    var keyuses = id_init_keyuses.value.trim();
    var password = id_init_password.value.trim();
    
    if (seed == "") {
        alert("Please enter your seed phrase");
        return;
    }
    
    if (password == "") {
        alert("Please enter a password to encrypt your wallet");
        return;
    }
    
    STORAGE.setFilePrfix("wallet_1");
    STORAGE.setPassword(password);
    
    var globaldata = STORAGE.getDataGlobal("**USER_GLOBAL**");
    if (globaldata != -1) {
        var userdetails = loadUserDetails();
        if (userdetails != -1 && userdetails != null) {
            USER_ACCOUNT = userdetails;
            hideInitPanel();
            postStartupDex();
            return;
        }
    }
    
    try {
        MINIMASK.meg.createseed(seed, function(resp) {
            USER_ACCOUNT.SEED = resp.data.phrase;
            USER_ACCOUNT.ADDRESS = resp.data.miniaddress;
            USER_ACCOUNT.PUBLICKEY = resp.data.publickey;
            USER_ACCOUNT.PRIVATEKEY = resp.data.privatekey;
            USER_ACCOUNT.SCRIPT = resp.data.script;
            USER_ACCOUNT.KEYUSES = parseInt(keyuses) || 0;
            
            saveUserDetails();
            hideInitPanel();
            postStartupDex();
        });
    } catch(err) {
        alert("You MUST be using the latest version of MiniMask (2.0+) for this function to work");
    }
}

function init_clearall() {
    if (confirm("Are you sure you wish to clear all data? This cannot be undone.")) {
        STORAGE.clearData();
        id_init_seed.value = "";
        id_init_keyuses.value = "0";
        id_init_password.value = "";
        alert("All data cleared");
    }
}

function init_createnew() {
    init_blakout_panel.style.display = "block";
    init_create_seed.style.display = "block";
    
    MINIMASK.meg.random(function(createresp) {
        document.getElementById('id_new_seed_phrase').textContent = createresp.data.keycode;
        document.getElementById('id_new_keyuses').value = 0;
    });
}

function saveNewSeed() {
    var seedPhrase = document.getElementById('id_new_seed_phrase').textContent;
    var keyuses = document.getElementById('id_new_keyuses').value;
    var password = document.getElementById('id_new_password').value;
    
    if (password == "") {
        alert("Please enter a password to encrypt your wallet");
        return;
    }
    
    STORAGE.setFilePrfix("wallet_1");
    STORAGE.setPassword(password);
    
    try {
        MINIMASK.meg.createseed(seedPhrase, function(resp) {
            USER_ACCOUNT.SEED = resp.data.phrase;
            USER_ACCOUNT.ADDRESS = resp.data.miniaddress;
            USER_ACCOUNT.PUBLICKEY = resp.data.publickey;
            USER_ACCOUNT.PRIVATEKEY = resp.data.privatekey;
            USER_ACCOUNT.SCRIPT = resp.data.script;
            USER_ACCOUNT.KEYUSES = parseInt(keyuses) || 100;
            
            saveUserDetails();
            hideCreateSeedPanel();
            postStartupDex();
        });
    } catch(err) {
        alert("You MUST be using the latest version of MiniMask (2.0+) for this function to work");
    }
}
