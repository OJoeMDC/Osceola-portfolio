import { Amplify } from "aws-amplify";

Amplify.configure({
    Auth: {
        Cognito: {
            userPoolId: "us-east-1_NLqfjT77h",
            userPoolClientId: "7j6c6oclku13kpq42na68u876p",
            loginWith: {
                email: true
            }
        }
    }
});