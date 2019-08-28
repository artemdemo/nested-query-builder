import React from 'react';
import events, { eventNames } from '../../services/events';
import Container from '../../components/Container/Container';
import Button from '../../components/Button/Button';
import MainMenu from '../../components/MainMenu/MainMenu';

const customQuery = {};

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
                            events.emit(eventNames.SET_QUERY, customQuery);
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
