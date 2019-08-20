import React from 'react';
import faker from 'faker';
import uuid from 'uuid/v1';
import NestedQuery from '../../components/NestedQuery/NestedQuery';

const MainView = () => {
    const predicateTypes = [
        // 'PredicateAtom',
        // 'PredicateGroup',
        'PredicateObject',
    ];
    return (
        <React.Fragment>
            <NestedQuery
                onRequestRuleData={() => new Promise((resolve) => {
                    console.log('onRequestRuleData');
                    setTimeout(() => {
                        resolve(Array.from(Array(10)).map(() => {
                            const name = faker.commerce.product();
                            const id = uuid();
                            return {
                                name,
                                value: id,
                                id,
                                type: predicateTypes[Math.floor(Math.random() * predicateTypes.length)],
                            };
                        }));
                    }, 200);
                })}
            />
        </React.Fragment>
    );
};

export default MainView;
