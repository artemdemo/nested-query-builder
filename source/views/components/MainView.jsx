/* eslint-disable react/sort-comp */
import React from 'react';
import _get from 'lodash/get';
import emitter, { eventNames, emitQuery } from '../../services/events';
import NestedQuery from '../../components/NestedQuery/NestedQuery';
import Button from '../../components/Button/Button';
import clearQuery from '../../components/NestedQuery/services/clearQuery';
import { loadPredicates } from '../../model/predicates/predicatesReq';

const STORED_QUERY = 'STORED_QUERY';

const loadSaveQuery = () => new Promise((resolve, reject) => {
    const queryStr = localStorage.getItem(STORED_QUERY);
    if (queryStr) {
        try {
            resolve(JSON.parse(queryStr));
        } catch (e) {
            console.error(e);
            reject(e);
        }
    }
});

class MainView extends React.PureComponent {
    state = {
        query: null,
        rawQuery: null,
        shouldClearQuery: true,
        queryIsValid: true,
        canUseSavedQuery: false,
    };

    nestedQueryRef = React.createRef();

    componentDidMount() {
        emitter.on(eventNames.SET_QUERY, (rawQuery) => {
            this.setState({ rawQuery });
        });
        loadSaveQuery()
            .then(() => {
                this.setState({
                    canUseSavedQuery: true,
                });
            });
    }

    renderButtons() {
        return (
            <React.Fragment>
                <Button
                    onClick={() => {
                        this.setState({
                            queryIsValid: this.nestedQueryRef.current.validate(),
                        });
                    }}
                >
                    Validate query
                </Button>
                {' '}
                <Button
                    onClick={() => {
                        if (this.nestedQueryRef.current.validate()) {
                            localStorage.setItem(STORED_QUERY, JSON.stringify(clearQuery(this.state.query)));
                            this.setState({
                                canUseSavedQuery: true,
                            });
                        }
                    }}
                    disabled={!this.state.query}
                >
                    Save current query
                </Button>
                {' '}
                <Button
                    onClick={() => {
                        loadSaveQuery()
                            .then((query) => {
                                emitQuery(query);
                            });
                    }}
                    disabled={!this.state.canUseSavedQuery}
                >
                    Load saved query
                </Button>
            </React.Fragment>
        );
    }

    render() {
        return (
            <React.Fragment>
                <NestedQuery
                    query={this.state.rawQuery}
                    onRequestRuleData={(parentPredicate) => {
                        // Notice, that this function is accepting `parentPredicate`.
                        // It's data about _parent_ element, not actually Selector of the child element.
                        const baseRi = _get(parentPredicate, 'baseRi', null);
                        return loadPredicates(baseRi);
                    }}
                    onChange={(query) => {
                        this.setState({ query });
                    }}
                    validateAtomValue={(value, prevAtomObject) => {
                        const max = _get(prevAtomObject, 'data.max', null);
                        const min = _get(prevAtomObject, 'data.min', null);
                        if (max !== null && min !== null) {
                            const numValue = parseFloat(value);
                            return numValue <= max && numValue >= min;
                        }
                        return true;
                    }}
                    ref={this.nestedQueryRef}
                />
                <br />
                {this.renderButtons()}
                <hr />
                <div className='form-group form-check'>
                    <input
                        type='checkbox'
                        className='form-check-input'
                        id='clearQuery'
                        checked={this.state.shouldClearQuery}
                        onChange={() => {
                            this.setState(prevState => ({
                                shouldClearQuery: !prevState.shouldClearQuery,
                            }));
                        }}
                    />
                    <label className='form-check-label' htmlFor='clearQuery'>Clear query</label>
                </div>
                <hr />
                <pre>
                    queryIsValid: {this.state.queryIsValid ? 'true' : 'false'}
                </pre>
                <pre>
                    {JSON.stringify(
                        this.state.shouldClearQuery ? clearQuery(this.state.query) : this.state.query,
                        null,
                        2,
                    )}
                </pre>
            </React.Fragment>
        );
    }
}

export default MainView;
