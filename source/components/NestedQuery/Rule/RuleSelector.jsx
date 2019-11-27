import React from 'react';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import Loading from '../Loading/Loading';
import NQObject from '../NQObject';
import NQAtom from '../NQAtom';
import NQRule, {$ID} from '../NQRule';
import NQGroup from '../NQGroup';
import Select from '../../Select/Select';
import { predicateTypes } from '../constants';
import { dataProp } from './ruleProps';

const SELECT_PLACEHOLDER = {
    name: 'Select...',
    value: 'Select...',
    disabled: true,
};

class RuleSelector extends React.PureComponent {
    state = {
        loading: false,
        loadingError: false,
        viewName: '',
        selectList: [],
        selectedValue: SELECT_PLACEHOLDER,
    };

    componentDidMount() {
        const { data } = this.props;
        const isNQObject = data instanceof NQObject;
        const isNQAtom = data instanceof NQAtom;
        if (isNQObject || isNQAtom) {
            if (data.name) {
                this.setState({
                    viewName: data.name,
                });
            }
        } else {
            this.requestData();
        }
    }

    /**
     * Handle select change
     * @param item {object}
     * @param item.name {string}
     * @param item.value {string}
     * @param item.type {string}
     * @param item.baseRi {string} - resource identifier (arbitrary id, provided by the user)
     * @param keepValueOp {boolean} - keep value and operator, don't reset them.
     *                                Usually both of them should be reseted, when Rule is changed.
     *                                But not when we update Atom after receiving data from the server.
     */
    handleChange = (item, keepValueOp = false) => {
        const { onChange } = this.props;
        this.setState({
            selectedValue: item,
        });
        const data = {
            [$ID]: item[$ID],
            value: undefined,
            operator: undefined,
        };
        if (keepValueOp) {
            data.value = _get(this.props, 'data.value', undefined);
            data.operator = _get(this.props, 'data.operator', undefined);
        }
        if (item.type === predicateTypes.ATOM) {
            onChange(new NQAtom({
                ...data,
                name: item.name,
                baseRi: item.baseRi,
            }, item));
        } else if (item.type === predicateTypes.GROUP) {
            onChange(new NQGroup({
                ...data,
                // By default I'm adding general `NQRule`.
                // It will be placeholder for the next selection.
                predicates: [new NQRule({})],
            }, item));
        } else if (item.type === predicateTypes.OBJECT) {
            onChange(new NQObject({
                ...data,
                name: item.name,
                baseRi: item.baseRi,
                // `object` could have only one predicate.
                // The easiest solution is to have group placed there by default.
                predicate: new NQGroup({
                    // By default I'm adding general `NQRule`.
                    // It will be placeholder for the next selection.
                    predicates: [new NQRule({})],
                }),
            }, item));
        }
    };

    requestData() {
        const { onRequestData, data } = this.props;
        const result = onRequestData();
        if (result instanceof Promise) {
            this.setState({ loading: true });
            result
                .then((options) => {
                    const selectList = [
                        SELECT_PLACEHOLDER,
                        ...options.map(item => ({
                            ...item,
                            value: item.baseRi,
                        })),
                    ];
                    this.setState({
                        selectList,
                        loading: false,
                    });
                    const selectedValue = selectList.find(item => item.baseRi === data.baseRi);
                    if (selectedValue) {
                        // Here I'm calling `handleChange`,
                        // this way NQAtom will be wrapped including also original data.
                        this.handleChange(selectedValue, true);
                    } else {
                        this.setState({
                            selectedValue: SELECT_PLACEHOLDER,
                        });
                    }
                })
                .catch((err) => {
                    this.setState({
                        loading: false,
                        loadingError: true,
                    });
                    console.error(err);
                });
        } else {
            this.setState({
                selectList: result,
                loading: false,
            });
        }
    }

    renderSelect() {
        if (this.state.selectList.length === 0) {
            return (
                <button
                    onClick={() => {
                        this.requestData();
                    }}
                    className='form-control'
                >
                    {this.state.viewName}
                </button>
            );
        }
        const disabled = this.state.loading || this.state.loadingError;
        return (
            <Select
                onChange={this.handleChange}
                value={this.state.selectedValue}
                disabled={disabled}
                list={this.state.selectList}
            />
        );
    }

    render() {
        return (
            <Loading
                isLoading={this.state.loading}
            >
                {this.renderSelect()}
            </Loading>
        );
    }
}

RuleSelector.propTypes = {
    data: dataProp.isRequired,
    onRequestData: PropTypes.func.isRequired,
    onChange: PropTypes.func.isRequired,
};

RuleSelector.defaultProps = {};

export default RuleSelector;
