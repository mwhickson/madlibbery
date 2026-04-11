// @ts-check
"use strict;";

import { data } from "./data.js";

const AppData = data;

class Token {
    static TOKEN_OPEN = "{{";
    static TOKEN_CLOSE = "}}";

    token;

    constructor(text) {
        if (text) {
            this.token = Token.CreateToken(text);
        }
    }

    getToken() {
        return this.token;
    }

    replaceToken(text, replacement = "", replaceAll = true) {
        return Token.ReplaceToken(text, this.token, replacement, replaceAll);
    }

    static CreateToken(text, open = Token.TOKEN_OPEN, close = Token.TOKEN_CLOSE) {
        return `${open}${text.toString().toUpperCase()}${close}`;
    }

    static ReplaceToken(text, token, replacement = "", replaceAll = true) {
        if (text && token) {
            if (replaceAll) {
                return text.replaceAll(token.toString().toUpperCase(), replacement);
            } else {
                return text.replace(token.toString().toUpperCase(), replacement);
            }
        }

        return "";
    }
}

class Template {
    body;
    tokens;
    values;

    constructor(text, tokens = [], values = []) {
        body = text ?? "";
        tokens = tokens ?? [];
        values = values ?? [];
    }

    resolveTemplate() {
        return Template.ResolveTemplate(this.body, this.tokens, this.values);
    }

    updateTokenValue(token, value) {
        // TODO:
    }

    static ResolveTemplate(text, tokens = [], values = []) {
        // TODO:
    }
}

// class UIHelper {
//     static GetElement(id = "") {
//         return document.getElementById(id) || {};
//     }

//     static RegisterUI() {
//         // App.UI.Buttons.AddAspect.onclick = AppController.Handlers.addGuidedAspect;
//         // App.UI.Inputs.Refresh.onchange = () => AppController.Handlers.updateCharacter("Refresh", App.UI.Inputs.Refresh.value);
//     }
// }

// class App {
//     static UI = {
//         Buttons: {
//             // AddAspect: UIHelper.GetElement("add-aspect-button"),
//         },
//         Display: {
//             // ScoreArray: UIHelper.GetElement("score-array"),
//         },
//         Inputs: {
//             // Name: UIHelper.GetElement("name-input"),
//         },
//         Selects: {
//             // Adjective: UIHelper.GetElement("adjective-selector"),
//         },
//     }
// }

// class AppController {
//     static Handlers = {
//         // print: () => {
//         //     AppController.renderLists(); // make sure that Aspects and Stunts are up to date
//         //     window.print();
//         // }
//     };

//     static init() {
//         UIHelper.RegisterUI();
//     }

//     // static mirrorPrintFields(v, id) {
//     //     const dest = UIHelper.GetElement(id);
//     //     dest.innerText = v;
//     // }

//     // static populateAdjectives() {
//     //     UIHelper.GetElement("adjective-selector").innerHTML = "<option></option>" + currentCharacter.Config.Adjectives.map(
//     //         (a) => `<option>${a}</option>`
//     //     ).join("");
//     // }

//     static populateAll() {
//         // AppController.populateAdjectives();
//     }
// }

// export { App, AppController }

export { Template, Token };
