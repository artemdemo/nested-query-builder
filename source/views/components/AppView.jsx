import React from 'react';
import events, { eventNames } from '../../services/events';
import Container from '../../components/Container/Container';
import Button from '../../components/Button/Button';
import MainMenu from '../../components/MainMenu/MainMenu';

const customQuery = {
    operator: 'AND',
    predicate_type: 'PredicateGroup',
    predicates: [
        {
            predicate_type: 'PredicateAtom',
            name: 'Atom',
            baseRi: '254fb029-b4ed-40d0-a8af-36893a6eb8cb',
            value: 'test',
            operator: 'not_equal',
        },
        {
            predicate_type: 'PredicateObject',
            name: 'Bacon',
            baseRi: 'ce4e2227-a762-4463-b2e5-103d4e7bc9d4',
            predicate: {
                operator: 'AND',
                predicate_type: 'PredicateGroup',
                predicates: [
                    {
                        predicate_type: 'PredicateAtom',
                        name: 'Ham',
                        baseRi: 'e8f68267-d174-4686-845c-73080801e3ab',
                        value: '1',
                        operator: 'not_equal',
                    },
                    {
                        predicate_type: 'PredicateAtom',
                        name: 'Cheese',
                        baseRi: '12eafbda-209f-4c89-b82a-d131dbaefcf6',
                        value: '2',
                        operator: 'equal',
                    },
                ],
            },
        },
    ],
};

const AppView = (props) => {
    return (
        <Container>
            <div className='row'>
                <div className='col'>
                    <MainMenu />
                </div>
                <div className='col mt-3'>
                    <Button
                        onClick={() => {
                            events.emit(
                                eventNames.SET_QUERY,
                                // In order to prevent circular update `NestedQuery` will not replace query,
                                // if it is the same object as provided before.
                                // In order to replace query every time - it should be different object.
                                {
                                    ...customQuery,
                                },
                            );
                        }}
                    >
                        Set query
                    </Button>
                </div>
            </div>

            <hr />

            {props.children}
        </Container>
    );
};

export default AppView;
