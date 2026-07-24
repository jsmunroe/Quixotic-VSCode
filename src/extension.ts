import * as path from 'path';
import * as vscode from 'vscode';
import { LanguageClient, LanguageClientOptions, ServerOptions } from 'vscode-languageclient/node';

let client: LanguageClient;

export function activate(context: vscode.ExtensionContext) {
    // const serverPath = context.asAbsolutePath(
    //     path.join('server', 'Quixotic.LanguageServer.exe')
    // );

    const serverPath = 'C:\\Users\\jsmun\\source\\repos\\QuixoticLang\\Quixotic.LanguageServer\\bin\\Debug\\net10.0-windows\\Quixotic.LanguageServer.exe';

    const serverOptions: ServerOptions = {
        run: {
            command: serverPath
        },
        debug: {
            command: serverPath
        },
    }
    const outputChannel = vscode.window.createOutputChannel('Quixotic Language Server', { log: true });

    const clientOptions: LanguageClientOptions = {
        documentSelector: [
            {
                scheme: 'file',
                language: 'quixotic'
            }
        ],
        outputChannel
    }

    client = new LanguageClient(
        'quixoticLanguageServer',
        'Quixotic Language Server',
        serverOptions,
        clientOptions,
    )

    context.subscriptions.push(outputChannel);

    client.start();
}

export function deactivate(): Thenable<void> | undefined {
    return client?.stop();
}

