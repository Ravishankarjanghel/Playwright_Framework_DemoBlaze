export class getEnvValueUtility {
    getEnvValue(variableName: string): string {
        const value = process.env[variableName];
        if (!value) {
            throw new Error(`${variableName} must be set in the environment.`);
        }
        return value;
    }
}
