export interface MerriamWebsterEntry {
    shortdef?: string[];
    et?: Array<[string, string]>;
}

interface APIEntity {
    value: string;
    exist: boolean;
}

export interface APIInterface {
    definition: APIEntity;
    etymology: APIEntity;
}

export const LOADING_WORD_INFO: APIInterface = {
    definition: { value: "Loading...", exist: false },
    etymology: { value: "Loading...", exist: false },
};

export function handleAPIResult(data: unknown): APIInterface {
    const wordInfo = Array.isArray(data) ? (data[0] as MerriamWebsterEntry | undefined) : undefined;
    return {
        definition: handleDefinition(wordInfo),
        etymology: handleEtymology(wordInfo),
    };
}

function handleDefinition(wordInfo: MerriamWebsterEntry | undefined): APIEntity {
    if (!wordInfo?.shortdef?.length) {
        return {
            value: "No definition available at the moment",
            exist: false,
        };
    }
    return {
        value: wordInfo.shortdef.join(". Another definition is: "),
        exist: true,
    };
}

function handleEtymology(wordInfo: MerriamWebsterEntry | undefined): APIEntity {
    if (!wordInfo?.et?.length) {
        return {
            value: "No etymology available at the moment",
            exist: false,
        };
    }
    const sentence = wordInfo.et
        .map((et) => et[1])
        .filter((text): text is string => Boolean(text))
        .join(". In addition, ");

    if (!sentence) {
        return {
            value: "No etymology available at the moment",
            exist: false,
        };
    }
    return {
        value: sentence,
        exist: true,
    };
}
