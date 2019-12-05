import React from 'react';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import Loading from '../Loading/Loading';
import NQObject from '../NQObject';
import NQAtom from '../NQAtom';
import NQRule from '../NQRule';
import NQGroup from '../NQGroup';
import { $ID } from '../NQBaseRule';
import Select from '../../Select/Select';
import { predicateTypes } from '../constants';
import { dataProp } from './ruleProps';

const SELECT_PLACEHOLDER = {
    name: 'Select...',
    value: 'Select...',
    disabled: true,
};

class RuleSelector extends React.PureComponent {
    // Reference to the data object.
    // See `componentWillUnmount` for more explanation.
    static refDataMap = new WeakMap();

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
        if (RuleSelector.refDataMap.has(data)) {
            this.setState({
                selectList: RuleSelector.refDataMap.get(data),
                selectedValue: data.data,
            });
            RuleSelector.refDataMap.delete(data);
        } else if (isNQObject || isNQAtom) {
            if (data.name) {
                this.setState({
                    viewName: data.name,
                });
            }
        } else {
            this.requestData();
        }
    }

    componentWillUnmount() {
        const { data } = this.props;
        // I'll save reference only if data is meaningful - user selected something.
        if (data.data) {
            // Here I'm saving reference to the original data object with list of options.
            // I need it to solve issue related to NQObject.predicate :
            // When there is only one child, it shouldn't be wrapped in NQGroup,
            // but if we're adding an addition child, then we need to wrap it in NQGroup.
            // It causes remounting of the Rules and I need to save data in the process.
            RuleSelector.refDataMap.set(data, this.state.selectList);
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
        };
        if (item.type === predicateTypes.ATOM) {
            if (keepValueOp) {
                data.value = _get(this.props, 'data.value', undefined);
                data.operator = _get(this.props, 'data.operator', undefined);
            }
            onChange(new NQAtom({
                // Default operator
                operator: _get(item, 'comparisons[0]'),
                // Default value
                value: undefined,
                // `data` will override `value` and `operator` (if these props are defined)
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
                // By default I'm adding general `NQRule`.
                // If we'll need more rules, then root rule should be replaced with group.
                predicate: new NQRule({}),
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
        const { data } = this.props;
        return (
            <Select
                onChange={this.handleChange}
                value={this.state.selectedValue}
                disabled={disabled}
                list={this.state.selectList}
                error={!data.valid && this.state.selectedValue === SELECT_PLACEHOLDER}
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
